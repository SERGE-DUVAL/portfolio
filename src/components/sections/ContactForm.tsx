import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { site } from '~/content/site';
import { useI18n } from '~/i18n/useLocale';
import {
  contactSchema,
  contactSubjects,
  fieldErrors,
  MESSAGE_MAX,
  type ContactFieldErrors,
  type ContactInput,
} from '~/lib/contactSchema';
import { Button } from '../ui/Button';
import { Turnstile } from './Turnstile';

type Status = 'idle' | 'sending' | 'success' | 'error';

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

const inputClass =
  'mt-1.5 w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-sm text-text placeholder:text-muted/70 focus:border-accent focus:outline-none focus-visible:outline-2 aria-[invalid=true]:border-danger';

export function ContactForm() {
  const { locale, t } = useI18n();
  const uid = useId();
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [token, setToken] = useState('');
  const [captchaError, setCaptchaError] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const id = (field: string) => `${uid}-${field}`;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const input = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      subject: String(data.get('subject') ?? ''),
      message: String(data.get('message') ?? ''),
    };

    const parsed = contactSchema.safeParse(input);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      const first = (Object.keys(input) as (keyof ContactInput)[]).find((k) => errs[k]);
      if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});

    if (SITE_KEY && !token) {
      setCaptchaError(true);
      return;
    }
    setCaptchaError(false);

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...parsed.data,
          turnstileToken: token,
          website: String(data.get('website') ?? ''),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    } finally {
      setResetSignal((n) => n + 1);
    }
  }

  const describedBy = (field: keyof ContactInput) =>
    errors[field] ? id(`${field}-error`) : undefined;
  const errorText = (field: keyof ContactInput) => {
    const key = errors[field];
    return key ? (
      <p id={id(`${field}-error`)} className="mt-1.5 text-sm text-danger">
        {t.contact.errors[key]}
      </p>
    ) : null;
  };

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5" aria-describedby={id('status')}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id('name')} className="text-sm font-medium">
            {t.contact.form.name}
          </label>
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy('name')}
            className={inputClass}
          />
          {errorText('name')}
        </div>
        <div>
          <label htmlFor={id('email')} className="text-sm font-medium">
            {t.contact.form.email}
          </label>
          <input
            id={id('email')}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy('email')}
            className={inputClass}
          />
          {errorText('email')}
        </div>
      </div>

      <div>
        <label htmlFor={id('subject')} className="text-sm font-medium">
          {t.contact.form.subject}
        </label>
        <select
          id={id('subject')}
          name="subject"
          required
          defaultValue="stage"
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={describedBy('subject')}
          className={inputClass}
        >
          {contactSubjects.map((s) => (
            <option key={s} value={s}>
              {t.contact.form.subjects[s]}
            </option>
          ))}
        </select>
        {errorText('subject')}
      </div>

      <div>
        <label htmlFor={id('message')} className="text-sm font-medium">
          {t.contact.form.message}
        </label>
        <textarea
          id={id('message')}
          name="message"
          rows={6}
          required
          maxLength={MESSAGE_MAX}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy('message')}
          className={inputClass}
        />
        {errorText('message')}
      </div>

      {/* Honeypot : caché aux humains et aux lecteurs d'écran. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id('website')}>{t.contact.form.honeypot}</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {SITE_KEY ? (
        <div>
          <Turnstile
            siteKey={SITE_KEY}
            onToken={setToken}
            resetSignal={resetSignal}
            language={locale}
          />
          {captchaError ? (
            <p className="mt-1.5 text-sm text-danger">{t.contact.form.captchaMissing}</p>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <Send aria-hidden="true" className="size-4" />
          )}
          {status === 'sending' ? t.contact.form.sending : t.contact.form.submit}
        </Button>
      </div>

      <div id={id('status')} role="status" aria-live="polite" className="text-sm">
        {status === 'success' ? (
          <p className="inline-flex items-center gap-2 text-success">
            <CheckCircle2 aria-hidden="true" className="size-4" />
            {t.contact.form.success}
          </p>
        ) : null}
        {status === 'error' ? (
          <p className="text-danger">
            {t.contact.form.error} {t.contact.form.errorFallback}{' '}
            <a href={`mailto:${site.email}`} className="font-semibold text-accent-text underline">
              {site.email}
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  );
}
