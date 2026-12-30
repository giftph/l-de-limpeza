import { createBrowserRouter, type RouteObject } from 'react-router';
import { Layout } from './components/Layout';
import { ErrorPage } from './pages/ErrorPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { QuotePage } from './pages/QuotePage';
import { serviceLoader, ServicePage } from './pages/ServicePage';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'orcamento', element: <QuotePage /> },
      { path: 'privacidade', element: <PrivacyPage /> },
      { path: 'servicos/:slug', loader: serviceLoader, element: <ServicePage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
