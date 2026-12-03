import type { Locale } from '~/content/types';

const labels = {
  fr: {
    caption: 'Matrice de confusion — jeu de test, seuil d’alerte',
    actual: 'Réel',
    predicted: 'Prédit',
    fraud: 'Fraude',
    normal: 'Normale',
  },
  en: {
    caption: 'Confusion matrix — test set, alert threshold',
    actual: 'Actual',
    predicted: 'Predicted',
    fraud: 'Fraud',
    normal: 'Legitimate',
  },
};

/** Matrice de confusion en HTML statique (valeurs issues du dépôt, pas de calcul côté client). */
export function ConfusionMatrix({
  locale,
  tp,
  fn,
  fp,
  tn,
}: {
  locale: Locale;
  tp: number;
  fn: number;
  fp: number;
  tn: number;
}) {
  const l = labels[locale];
  const fmt = (n: number) => n.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-US');
  const cell = 'border border-border px-4 py-3 text-center font-mono text-lg';

  return (
    <div className="my-6 overflow-x-auto">
      <table className="!w-auto border-collapse">
        <caption className="mb-2 text-left text-sm text-muted">{l.caption}</caption>
        <thead>
          <tr>
            <td className="!border-0" />
            <th scope="col" className="!border-0 px-4 text-center text-sm font-normal text-muted">
              {l.predicted} : {l.fraud}
            </th>
            <th scope="col" className="!border-0 px-4 text-center text-sm font-normal text-muted">
              {l.predicted} : {l.normal}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" className="!border-0 pr-4 text-sm font-normal text-muted">
              {l.actual} : {l.fraud}
            </th>
            <td className={`${cell} bg-accent/15 text-accent-text`}>{fmt(tp)}</td>
            <td className={cell}>{fmt(fn)}</td>
          </tr>
          <tr>
            <th scope="row" className="!border-0 pr-4 text-sm font-normal text-muted">
              {l.actual} : {l.normal}
            </th>
            <td className={cell}>{fmt(fp)}</td>
            <td className={`${cell} bg-accent/15 text-accent-text`}>{fmt(tn)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
