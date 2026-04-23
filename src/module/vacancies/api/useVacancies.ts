import { http } from '@/utils/requester/requester';
import type { Paginated, TVacancy } from '../types';
import { ApiError } from '@/utils/types';
import { useQuery } from '@tanstack/react-query';

export const useVacancies = () =>
  useQuery<Paginated<TVacancy>, ApiError, TVacancy[]>({
    queryKey: ['vacancies'],
    queryFn: () => http.get('/api/v1/vacancies/'),
    select: (data) =>
      (data.results ?? [])
        .filter((item) => item.is_active)
        .sort((a, b) => a.order_id - b.order_id),
    retry: false,
  });
