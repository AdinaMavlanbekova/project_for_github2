import { useQuery } from '@tanstack/react-query';
import type { TNewsDetail } from '../types';
import type { ApiError } from '@/utils/types';
import { http } from '@/utils/requester/requester';

export const useNewsOpen = (slug?: string) =>
  useQuery<TNewsDetail, ApiError>({
    queryKey: ['news', 'detail', slug],
    queryFn: async () => {
      return http.get<TNewsDetail>(`/api/v1/news/${slug}/`);
    },
    enabled: !!slug,
    retry: false,
  });
