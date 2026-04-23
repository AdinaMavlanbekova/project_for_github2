import { http } from '@/utils/requester/requester';
import { useQuery } from '@tanstack/react-query';
import type { OfficeApi } from '../types';
import type { ApiError } from '@/utils/types';

export const useContacts = () =>
  useQuery<OfficeApi[], ApiError>({
    queryKey: ['offices'],
    queryFn: () => http.get<OfficeApi[]>('/api/v1/offices/'),
    staleTime: 5 * 60 * 1000,
  });
