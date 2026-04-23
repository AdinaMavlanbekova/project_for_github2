import { http } from '@/utils/requester/requester';
import { ApiError } from '@/utils/types';
import { useQuery } from '@tanstack/react-query';
import type {
  IHomeResponse,
  IHomeState,
  Paginated,
  PromotionDto,
  ValuteDto,
  Review,
} from '../types';

const fetchPaginated = async <T>(url: string): Promise<T[]> => {
  const res = await http.get<Paginated<T>>(url);
  return res.results;
};

export const usePromotions = () =>
  useQuery<PromotionDto[], ApiError>({
    queryKey: ['promotions'],
    queryFn: () => fetchPaginated<PromotionDto>('/api/v1/homepage/promotions/'),
  });

export const useValute = () =>
  useQuery<ValuteDto[], ApiError>({
    queryKey: ['valute'],
    queryFn: () => http.get<ValuteDto[]>('/api/v1/currency/table/'),
    retry: false,
    staleTime: 30_000,
  });

export const useHome = (): IHomeState => {
  const { data, isLoading, isFetching, error, refetch } =
    useQuery<IHomeResponse>({
      queryKey: ['home'],
      queryFn: () => http.get<IHomeResponse>('/api/v1/homepage/'),
      staleTime: 5 * 60 * 1000,
      retry: 1,
    });

  return {
    mainSlaid: data?.mainSlaid ?? [],
    companyMission: data?.companyMission ?? [],
    chooseUs: data?.whyChooseUs ?? [],
    contacts: data?.contacts ?? [],
    isLoading: isLoading || isFetching,
    error: error ? 'ошибка загрузки данных главной страницы' : null,
    fetchAbout: async () => {
      await refetch();
    },
  };
};

export const useReviews = () =>
  useQuery<Review[], ApiError>({
    queryKey: ['reviews'],
    queryFn: () => fetchPaginated<Review>('/api/v1/reviews/'),
  });
