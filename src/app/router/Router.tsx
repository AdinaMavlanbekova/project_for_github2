import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../layouts/Layouts';
import { paths } from '@/utils/constants/constants';
import Error404 from '@/pages/error404/Error404';
const HomePage = lazy(() => import('@/pages/home/Home'));
const AboutCompanyPage = lazy(
  () => import('@/pages/aboutCompanyPage/AboutCompanyPage'),
);
const ContactsPage = lazy(() => import('@/pages/contactsPage/ContactsPage'));
const CreditsPage = lazy(() => import('@/pages/creditsPage/CreditsPage'));
const CreditOpenPage = lazy(
  () => import('@/pages/creditOpenPage/CreditOpenPage'),
);
const NewsPage = lazy(() => import('@/pages/newsPage/NewsPage'));
const NewsOpenPage = lazy(() => import('@/pages/newsOpenPage/newsOpenPage'));
const SupportPage = lazy(() => import('@/pages/supportPage/SupportPage'));
const LoanAppPage = lazy(() => import('@/pages/loanAppPage/LoanAppPage'));
const VacanciesPage = lazy(() => import('@/pages/vacanciesPage/VacanciesPage'));
const VacanciesOpenPage = lazy(
  () => import('@/pages/vacanciesOpenPage/VacanciesOpenPage'),
);

export const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <Error404 />,
    children: [
      {
        path: paths.home,
        element: <HomePage />,
      },
      {
        path: paths.about,
        element: <AboutCompanyPage />,
      },
      {
        path: paths.contacts,
        element: <ContactsPage />,
      },
      {
        path: paths.credits,
        element: <CreditsPage />,
      },
      {
        path: '/credits/:slug',
        element: <CreditOpenPage />,
      },
      {
        path: paths.news,
        element: <NewsPage />,
      },
      {
        path: '/news/:slug',
        element: <NewsOpenPage />,
      },
      {
        path: paths.support,
        element: <SupportPage />,
      },
      {
        path: '/vacancies',
        children: [
          {
            index: true,
            element: <VacanciesPage />,
          },
          {
            path: ':slug',
            element: <VacanciesOpenPage />,
          },
        ],
      },
      {
        path: paths.loanApplication,
        element: <LoanAppPage />,
      },
      {
        path: '*',
        element: <Error404 />,
      },
    ],
  },
]);
