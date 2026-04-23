import type { Paginated } from '@/module/home/types';
import { useQuery } from '@tanstack/react-query';
import type { DocItem, FaqItem, Options } from '../types';
import type { ApiError } from '@/utils/types';
import { http } from '@/utils/requester/requester';

export const useSupportFaq = (options?: Options) =>
  useQuery<Paginated<FaqItem>, ApiError, FaqItem[]>({
    queryKey: ['supportFaq'],
    queryFn: () => http.get('/api/v1/support/support/faq/'),
    select: (data) => data.results ?? [],
    retry: false,
    enabled: options?.enabled,
  });

export const useSupportDoc = (options?: Options) =>
  useQuery<Paginated<DocItem>, ApiError, DocItem[]>({
    queryKey: ['supportDoc'],
    queryFn: () => http.get('/api/v1/support/support/documents/'),
    select: (data) => data.results ?? [],
    retry: false,
    enabled: options?.enabled,
  });
