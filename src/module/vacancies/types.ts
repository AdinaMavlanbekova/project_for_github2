export interface IVacancy {
  title: string;
  region: string;
  department: string;
  subtitle: string;
  schedule: string;
}

export interface TVacancy {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  publication_date: string;
  department: string;
  region: string;
  schedule: string;
  image: string;
  is_active: boolean;
  order_id: number;
  employment_type: 'full' | 'part' | 'intern' | string;
}

export interface VacanciesState {
  items: TVacancy[];
  isLoading: boolean;
  error: string | null;

  fetchVacancies: () => Promise<void>;
  reset: () => void;
}

export interface VacancyCardProps {
  vacancy: TVacancy;
}

export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};
