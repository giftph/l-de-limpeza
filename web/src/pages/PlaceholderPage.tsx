type PlaceholderPageProps = {
  title: string;
};

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <section>
      <h1 className="text-2xl font-bold text-brand-dark">{title}</h1>
      <p className="mt-2 text-ink/80">Página em construção.</p>
    </section>
  );
}
