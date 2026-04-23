import { useQuery } from '@tanstack/react-query';
import { http } from '@/utils/requester/requester';
import type { AboutCompanyState, IAboutResponse } from '../types';

export const useAboutCompany = (): AboutCompanyState => {
  const { data, isLoading, isFetching, error, refetch } =
    useQuery<IAboutResponse>({
      queryKey: ['aboutCompany'],
      queryFn: () => http.get<IAboutResponse>('/api/v1/about_us/'),
      staleTime: 5 * 60 * 1000,
      retry: 1,
    });

  return {
    history: data?.history ?? [],
    certificates: data?.certificates ?? [],
    rulers: data?.rulers ?? [],
    isLoading: isLoading || isFetching,
    error: error ? 'Ошибка загрузки данных о компании' : null,
    fetchAbout: async () => {
      await refetch();
    },
  };
};
