import { contactPayloadSchema, fieldErrors } from './contactSchema.js';

export interface ContactEnv {
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  /** 'production' sur Vercel en production. */
  VERCEL_ENV?: string;
}

type ErrorCode =
  | 'method_not_allowed'
  | 'payload_too_large'
  | 'invalid_json'
  | 'invalid_fields'
  | 'rate_limited'
  | 'captcha_failed'
  | 'server_misconfigured'
  | 'send_failed';

const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };

const json = (status: number, body: Record<string, unknown>) => Response.json(body, { status });
const fail = (status: number, error: ErrorCode, extra: Record<string, unknown> = {}) =>
  json(status, { ok: false, error, ...extra });

/** Limitation simple par IP, en mémoire (par instance serverless : best effort). */
const hits = new Map<string, number[]>();
export function isRateLimited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT.max;
}
export function resetRateLimit(): void {
  hits.clear();
}

async function verifyTurnstile(
  secret: string,
  token: string,
  ip: string | null,
  fetchImpl: typeof fetch,
): Promise<boolean> {
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  const res = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

const subjectLabels = { stage: 'Stage', alternance: 'Alternance', autre: 'Autre' } as const;

/** Logique de POST /api/contact, indépendante de Vercel (testable avec un fetch simulé). */
export async function handleContact(
  request: Request,
  env: ContactEnv,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  if (request.method !== 'POST') return fail(405, 'method_not_allowed');

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return fail(413, 'payload_too_large');

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, 'invalid_json');
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) return fail(400, 'invalid_fields', { fields: fieldErrors(parsed.error) });
  const data = parsed.data;

  // Honeypot rempli : on fait comme si tout allait bien, sans rien envoyer.
  if (data.website) return json(200, { ok: true });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? null;
  if (ip && isRateLimited(ip)) return fail(429, 'rate_limited');

  const isProd = env.VERCEL_ENV === 'production';
  if (env.TURNSTILE_SECRET_KEY) {
    const human = await verifyTurnstile(
      env.TURNSTILE_SECRET_KEY,
      data.turnstileToken,
      ip,
      fetchImpl,
    );
    if (!human) return fail(403, 'captcha_failed');
  } else if (isProd) {
    return fail(500, 'server_misconfigured');
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    return fail(500, 'server_misconfigured');
  }

  const res = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: data.email,
      subject: `[Portfolio] ${subjectLabels[data.subject]} — ${data.name}`,
      text: `Nom : ${data.name}\nE-mail : ${data.email}\nObjet : ${subjectLabels[data.subject]}\n\n${data.message}`,
    }),
  });
  if (!res.ok) return fail(502, 'send_failed');

  return json(200, { ok: true });
}
