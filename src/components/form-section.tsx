export function FormSection({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-6 border-t border-line bg-paper-deep">
      <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.6fr]">
        <div data-reveal="heading">
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-4 text-ink-soft">{lead}</p>
        </div>
        <div className="min-w-0 rounded-3xl border border-line bg-paper p-5 sm:p-8">{children}</div>
      </div>
    </section>
  );
}
