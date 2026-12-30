type PlaceholderPageProps = {
  title: string;
};

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold text-brand-dark">{title}</h1>
      <p className="mt-2 text-ink/80">Página em construção.</p>
    </section>
  );
}
