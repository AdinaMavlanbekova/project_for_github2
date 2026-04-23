import { http } from '@/utils/requester/requester';
import type { TVacancyDetail } from '../types';
import { ApiError } from '@/utils/types';
import { useQuery } from '@tanstack/react-query';

export const useVacancyOpen = (slug?: string) =>
  useQuery<TVacancyDetail, ApiError>({
    queryKey: ['vacancy', 'detail', slug],
    queryFn: async () => {
      return http.get<TVacancyDetail>(`/api/v1/vacancies/${slug}/`);
    },
    enabled: !!slug,
    retry: false,
  });
