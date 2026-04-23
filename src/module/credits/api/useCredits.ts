import type { Paginated } from '@/module/home/types';
import { useQuery } from '@tanstack/react-query';
import type { ICredits, ICreditsStep } from '../types';
import type { ApiError } from '@/utils/types';
import { http } from '@/utils/requester/requester';

export const useCredits = () =>
  useQuery<Paginated<ICredits>, ApiError, ICredits[]>({
    queryKey: ['credits'],
    queryFn: () => http.get('/api/v1/credits/'),
    select: (data) => data.results ?? [],
    retry: false,
  });

export const useCreditsSteps = () =>
  useQuery<Paginated<ICreditsStep>, ApiError, ICreditsStep[]>({
    queryKey: ['creditsSteps'],
    queryFn: () => http.get('/api/v1/credits/steps/'),
    select: (data) => data.results ?? [],
    retry: false,
  });
