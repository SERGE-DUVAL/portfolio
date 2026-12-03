import { handleContact } from '../src/lib/contactHandler.js';

/** Fonction serverless Vercel : POST /api/contact. Les clés ne sont lues que côté serveur. */
export async function POST(request: Request): Promise<Response> {
  return handleContact(request, {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    VERCEL_ENV: process.env.VERCEL_ENV,
  });
}
