import { createBrowserRouter, type RouteObject } from 'react-router';
import { Layout } from './components/Layout';
import { ErrorPage } from './pages/ErrorPage';
import { HomePage } from './pages/HomePage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { serviceLoader, ServicePage } from './pages/ServicePage';

// Real pages replace the remaining placeholders in later steps.
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'orcamento', element: <PlaceholderPage title="Pedir orçamento" /> },
      { path: 'privacidade', element: <PrivacyPage /> },
      { path: 'servicos/:slug', loader: serviceLoader, element: <ServicePage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
