export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-line">
      <div className="container-page py-14 sm:py-20">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-ink-soft sm:text-xl">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
