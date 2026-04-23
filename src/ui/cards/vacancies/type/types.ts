export interface VacancyCardItem {
  id: string;
  slug: string;
  title: string;
  region: string;
  department: string;
  subtitle: string;
  schedule: string;
  employment_type: 'full' | 'part' | 'intern' | string;
}

export interface VacanciesCardProps {
  item: VacancyCardItem;
}
