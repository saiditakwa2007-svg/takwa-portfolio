export default function Section({ id, title, dark, children }: { id: string; title: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={dark ? "bg-navy text-ivory" : ""}>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[1fr_2.2fr]">
        <h2 id={`${id}-h`} className="text-4xl leading-tight md:text-5xl">
          <span className="mb-5 block h-px w-14 bg-gold" />{title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}
