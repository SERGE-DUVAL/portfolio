import { beforeEach, describe, expect, it, vi } from 'vitest';
import { handleContact, resetRateLimit, type ContactEnv } from '~/lib/contactHandler';
import { contactSchema } from '~/lib/contactSchema';

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  subject: 'stage',
  message: 'Bonjour, je souhaite échanger au sujet d’un stage.',
};

describe('contactSchema', () => {
  it('accepte un message valide et retire les espaces', () => {
    const r = contactSchema.safeParse({ ...valid, name: '  Ada  ' });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.name).toBe('Ada');
  });

  it.each([
    [{ name: '' }, 'name', 'nameRequired'],
    [{ email: 'pas-un-email' }, 'email', 'emailInvalid'],
    [{ subject: 'spam' }, 'subject', 'subjectInvalid'],
    [{ message: 'court' }, 'message', 'messageTooShort'],
    [{ message: 'x'.repeat(5001) }, 'message', 'messageTooLong'],
  ])('rejette %o', (patch, field, key) => {
    const r = contactSchema.safeParse({ ...valid, ...patch });
    expect(r.success).toBe(false);
    if (!r.success) {
      const issue = r.error.issues.find((i) => i.path[0] === field);
      expect(issue?.message).toBe(key);
    }
  });
});

describe('POST /api/contact', () => {
  const env: ContactEnv = {
    RESEND_API_KEY: 're_test',
    TURNSTILE_SECRET_KEY: 'secret',
    CONTACT_TO_EMAIL: 'to@example.com',
    CONTACT_FROM_EMAIL: 'Portfolio <from@example.com>',
    VERCEL_ENV: 'production',
  };

  const request = (body: unknown, ip = '1.2.3.4') =>
    new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });

  const okFetch = () =>
    vi.fn(async (url: string | URL | Request) =>
      String(url).includes('turnstile')
        ? Response.json({ success: true })
        : Response.json({ id: 'email_1' }),
    );

  beforeEach(() => resetRateLimit());

  it('envoie le message via Resend après vérification Turnstile', async () => {
    const fetchMock = okFetch();
    const res = await handleContact(request({ ...valid, turnstileToken: 'tok' }), env, fetchMock);
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const [url, init] = fetchMock.mock.calls[1] as unknown as [string, RequestInit];
    expect(url).toBe('https://api.resend.com/emails');
    const sent = JSON.parse(String(init.body));
    expect(sent.reply_to).toBe(valid.email);
    expect(sent.to).toEqual(['to@example.com']);
  });

  it('refuse un JSON invalide', async () => {
    const res = await handleContact(request('{oops'), env, okFetch());
    expect(res.status).toBe(400);
  });

  it('renvoie les erreurs de champ', async () => {
    const res = await handleContact(request({ ...valid, email: 'x' }), env, okFetch());
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({
      error: 'invalid_fields',
      fields: { email: 'emailInvalid' },
    });
  });

  it('refuse un corps trop gros', async () => {
    const res = await handleContact(
      request({ ...valid, message: 'x'.repeat(30_000) }),
      env,
      okFetch(),
    );
    expect(res.status).toBe(413);
  });

  it('ignore silencieusement le honeypot', async () => {
    const fetchMock = okFetch();
    const res = await handleContact(request({ ...valid, website: 'http://spam' }), env, fetchMock);
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('bloque si Turnstile échoue', async () => {
    const fetchMock = vi.fn(async () => Response.json({ success: false }));
    const res = await handleContact(request({ ...valid, turnstileToken: 'bad' }), env, fetchMock);
    expect(res.status).toBe(403);
  });

  it('refuse de fonctionner en production sans clé Turnstile', async () => {
    const res = await handleContact(
      request(valid),
      { ...env, TURNSTILE_SECRET_KEY: undefined },
      okFetch(),
    );
    expect(res.status).toBe(500);
  });

  it('limite le nombre de messages par IP', async () => {
    const fetchMock = okFetch();
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) {
      statuses.push(
        (await handleContact(request({ ...valid, turnstileToken: 't' }), env, fetchMock)).status,
      );
    }
    expect(statuses.slice(0, 5).every((s) => s === 200)).toBe(true);
    expect(statuses[5]).toBe(429);
  });

  it('signale un échec d’envoi', async () => {
    const fetchMock = vi.fn(async (url: string | URL | Request) =>
      String(url).includes('turnstile')
        ? Response.json({ success: true })
        : new Response('', { status: 500 }),
    );
    const res = await handleContact(request({ ...valid, turnstileToken: 't' }), env, fetchMock);
    expect(res.status).toBe(502);
  });
});
