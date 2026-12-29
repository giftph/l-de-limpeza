import { createBrowserRouter, type RouteObject } from 'react-router';
import { Layout } from './components/Layout';
import { ErrorPage } from './pages/ErrorPage';
import { PlaceholderPage } from './pages/PlaceholderPage';

// Real pages replace these placeholders in later steps.
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <PlaceholderPage title="Início" /> },
      { path: 'orcamento', element: <PlaceholderPage title="Pedir orçamento" /> },
      { path: 'privacidade', element: <PlaceholderPage title="Privacidade" /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
