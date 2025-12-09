export default function SectionShell({ id, title, subtitle, children }) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-5 py-24">
      <div className="mb-10">
        <h2 className="text-3xl font-bold">{title}</h2>
        {subtitle && <p className="text-muted mt-2">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}
