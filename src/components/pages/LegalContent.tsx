import { site } from '~/content/site';
import { useI18n } from '~/i18n/useLocale';
import { Container } from '../ui/Container';

function Mail() {
  return (
    <a href={`mailto:${site.email}`} className="text-accent-text underline underline-offset-4">
      {site.email}
    </a>
  );
}

export function LegalContent() {
  const { locale, t } = useI18n();

  return (
    <Container className="py-14 sm:py-20">
      <h1 className="text-4xl font-semibold tracking-tight">{t.legal.title}</h1>
      <div className="prose-case mt-6 max-w-3xl">
        {locale === 'fr' ? (
          <>
            <h2>Éditeur</h2>
            <p>
              {site.name}, site personnel. Contact : <Mail />.
            </p>
            <h2>Hébergeur</h2>
            <p>
              Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis —{' '}
              <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
                vercel.com
              </a>
              .
            </p>
            <h2>Formulaire de contact</h2>
            <ul>
              <li>
                <strong>Données collectées</strong> : nom, adresse e-mail, objet et message.
              </li>
              <li>
                <strong>Finalité</strong> : répondre à votre message, et rien d’autre.
              </li>
              <li>
                <strong>Transmission</strong> : le message m’est envoyé par e-mail via le service
                Resend. La protection anti-spam est assurée par Cloudflare Turnstile.
              </li>
              <li>
                <strong>Conservation</strong> : aucune base de données. Le message n’est conservé
                que dans ma boîte mail, le temps de l’échange.
              </li>
              <li>
                <strong>Vos droits</strong> : vous pouvez demander l’accès, la rectification ou
                l’effacement de vos données en m’écrivant à <Mail />. Vous pouvez aussi adresser une
                réclamation à la CNIL.
              </li>
            </ul>
            <h2>Cookies</h2>
            <p>Ce site ne dépose aucun cookie de publicité ni de mesure d’audience.</p>
          </>
        ) : (
          <>
            <h2>Publisher</h2>
            <p>
              {site.name}, personal website. Contact: <Mail />.
            </p>
            <h2>Hosting</h2>
            <p>
              Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA —{' '}
              <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
                vercel.com
              </a>
              .
            </p>
            <h2>Contact form</h2>
            <ul>
              <li>
                <strong>Data collected</strong>: name, email address, subject and message.
              </li>
              <li>
                <strong>Purpose</strong>: replying to your message, and nothing else.
              </li>
              <li>
                <strong>Transmission</strong>: the message is sent to me by email through the Resend
                service. Spam protection is provided by Cloudflare Turnstile.
              </li>
              <li>
                <strong>Retention</strong>: no database. The message is only kept in my mailbox for
                the duration of the exchange.
              </li>
              <li>
                <strong>Your rights</strong>: you can request access to, correction or deletion of
                your data by writing to <Mail />. You may also lodge a complaint with the CNIL
                (French data protection authority).
              </li>
            </ul>
            <h2>Cookies</h2>
            <p>This site sets no advertising or audience-measurement cookies.</p>
          </>
        )}
      </div>
    </Container>
  );
}
