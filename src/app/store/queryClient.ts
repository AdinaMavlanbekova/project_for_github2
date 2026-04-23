import { QueryClient, QueryCache, MutationCache } from '@tanstack/react-query';
import { ApiError } from '@/utils/types';
import { router } from '../router/Router';

let isRedirecting = false;

const handleApiError = (error: unknown) => {
  if (!(error instanceof ApiError)) return;

  if (isRedirecting) return;

  if (error.status === 403) {
    isRedirecting = true;
    router.navigate('/forbidden');
  }
};

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => handleApiError(error),
  }),
  mutationCache: new MutationCache({
    onError: (error) => handleApiError(error),
  }),
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (error instanceof ApiError) {
          if (error.status === 403) {
            return false;
          }
        }
        return failureCount < 1;
      },
      refetchOnWindowFocus: true,
    },
  },
});
