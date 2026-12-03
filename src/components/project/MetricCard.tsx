import type { ProjectMetric } from '~/content/projects';
import type { Locale } from '~/content/types';

export function MetricCard({ metric, locale }: { metric: ProjectMetric; locale: Locale }) {
  return (
    <div className="rounded-xl border border-border bg-surface-2 p-4">
      <dd className="font-mono text-2xl font-semibold text-text sm:text-3xl">
        {metric.value[locale]}
      </dd>
      <dt className="mt-1 text-sm text-muted">{metric.label[locale]}</dt>
    </div>
  );
}

export function MetricGrid({
  metrics,
  locale,
  label,
}: {
  metrics: ProjectMetric[];
  locale: Locale;
  label: string;
}) {
  return (
    <dl aria-label={label} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {metrics.map((m) => (
        <MetricCard key={m.label.en} metric={m} locale={locale} />
      ))}
    </dl>
  );
}
