import { router } from './app/router/Router';
import { AccessibilityProvider } from './app/context/AccessibilityProvider';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import '@/utils/i18n/i18n';
import '@/app/styles/global.scss';
import '@/app/styles/resetStyles.scss';
import '@/app/styles/variables.scss';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      refetchInterval: false,
      refetchOnReconnect: false,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <AccessibilityProvider>
      <RouterProvider router={router} />
    </AccessibilityProvider>
  </QueryClientProvider>,
);
