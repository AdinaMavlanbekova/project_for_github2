import { useQuery } from '@tanstack/react-query';
import type { NewsFilterType, NewsItem, PaginatedResponse } from '../types';
import { http } from '@/utils/requester/requester';

type Params = {
  page: number;
  pageSize: number;
  type?: NewsFilterType;
};

export const useNews = ({ page, pageSize, type }: Params) =>
  useQuery<PaginatedResponse<NewsItem[]>, Error>({
    queryKey: ['news', { page, pageSize, type }],
    queryFn: async () => {
      const params = new URLSearchParams({
        page: String(page),
        page_size: String(pageSize),
      });
      if (type) params.set('news_type', type);

      return http.get<PaginatedResponse<NewsItem[]>>(
        `/api/v1/news/?${params.toString()}`,
      );
    },
    retry: false,
    staleTime: 30_000,
    placeholderData: (prev) => prev,
  });
