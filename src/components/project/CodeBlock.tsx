export function CodeBlock({
  code,
  output,
  language,
  outputLabel,
}: {
  code: string;
  output?: string;
  language: string;
  outputLabel: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-bg font-mono text-xs leading-relaxed sm:text-sm">
      <div className="flex items-center justify-between border-b border-border px-4 py-2 text-muted">
        <span>{language}</span>
      </div>
      <pre className="overflow-x-auto p-4 text-text">
        <code>{code}</code>
      </pre>
      {output !== undefined ? (
        <div className="border-t border-border">
          <p className="px-4 pt-2 text-muted">{outputLabel}</p>
          <pre className="overflow-x-auto px-4 pt-1 pb-4 text-success">
            <code>{output}</code>
          </pre>
        </div>
      ) : null}
    </div>
  );
}
