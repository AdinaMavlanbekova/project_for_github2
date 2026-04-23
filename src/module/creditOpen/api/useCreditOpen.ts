import { useQuery } from '@tanstack/react-query';
import type { CreditDetail } from '../Type';
import type { ApiError } from '@/utils/types';
import { http } from '@/utils/requester/requester';

export const useCreditOpen = (slug?: string) =>
  useQuery<CreditDetail, ApiError>({
    queryKey: ['creditDetail', 'detail', slug],
    queryFn: async () => {
      return http.get<CreditDetail>(`/api/v1/credits/${slug}/`);
    },
    enabled: !!slug,
    retry: false,
  });
