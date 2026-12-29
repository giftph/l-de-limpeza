import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

export function ErrorPage() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <h1 className="text-2xl font-bold text-brand-dark">
          {notFound ? 'Página não encontrada' : 'Algo deu errado'}
        </h1>
        <p className="mt-2 text-ink/80">
          {notFound
            ? 'O endereço acessado não existe.'
            : 'Tente recarregar a página. Se o problema continuar, fale com a gente pelo WhatsApp.'}
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-brand px-4 font-semibold text-white hover:bg-brand-dark"
        >
          Voltar para o início
        </Link>
      </main>
      <Footer />
    </div>
  );
}
