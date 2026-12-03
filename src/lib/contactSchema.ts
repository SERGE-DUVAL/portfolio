import { z } from 'zod/mini';

export const contactSubjects = ['stage', 'alternance', 'autre'] as const;
export type ContactSubject = (typeof contactSubjects)[number];

export const MESSAGE_MAX = 5000;

/**
 * Schéma partagé entre le formulaire (client) et la fonction /api/contact (serveur).
 * `zod/mini` : même validation, quelques Ko seulement dans le bundle client.
 * Les messages d'erreur sont des clés de traduction (dictionnaire contact.errors).
 */
export const contactSchema = z.object({
  name: z.string().check(z.trim(), z.minLength(1, 'nameRequired'), z.maxLength(100, 'nameTooLong')),
  email: z.string().check(z.trim(), z.maxLength(254, 'emailInvalid'), z.email('emailInvalid')),
  subject: z.enum(contactSubjects, 'subjectInvalid'),
  message: z
    .string()
    .check(
      z.trim(),
      z.minLength(10, 'messageTooShort'),
      z.maxLength(MESSAGE_MAX, 'messageTooLong'),
    ),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Corps de la requête POST /api/contact. */
export const contactPayloadSchema = z.extend(contactSchema, {
  /** Jeton Cloudflare Turnstile. */
  turnstileToken: z._default(z.string().check(z.maxLength(4096)), ''),
  /** Honeypot : un humain ne le voit pas et le laisse vide. */
  website: z._default(z.string().check(z.maxLength(500)), ''),
});

export type ContactErrorKey =
  | 'nameRequired'
  | 'nameTooLong'
  | 'emailInvalid'
  | 'subjectInvalid'
  | 'messageTooShort'
  | 'messageTooLong';

export type ContactFieldErrors = Partial<Record<keyof ContactInput, ContactErrorKey>>;

/** Première erreur par champ, sous forme de clé de traduction. */
export function fieldErrors(error: {
  issues: readonly { path: PropertyKey[]; message: string }[];
}): ContactFieldErrors {
  const out: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as keyof ContactInput | undefined;
    if (field && !out[field]) out[field] = issue.message as ContactErrorKey;
  }
  return out;
}
