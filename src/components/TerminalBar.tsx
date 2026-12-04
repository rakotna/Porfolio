export function TerminalBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-danger" aria-hidden />
      <span className="h-2.5 w-2.5 rounded-full bg-warning" aria-hidden />
      <span className="h-2.5 w-2.5 rounded-full bg-success" aria-hidden />
      <span className="ml-2 truncate font-mono text-xs text-muted">{title}</span>
    </div>
  );
}
