export function SectionTitle({ children, id }: { children: string; id: string }) {
  return (
    <h2 id={id} className="mb-8 font-mono text-2xl font-bold text-heading md:text-3xl">
      <span className="text-accent">&gt; </span>
      {children}
    </h2>
  );
}
