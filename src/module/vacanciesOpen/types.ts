export type VacancyItem = {
  id: string;
  title: string;
  city: string;
  otdel: string;
  text: string;
  grafik: string;
};

export type TVacancy = {
  id: number;
  title: string;
  subtitle: string;
  publication_date: string;
  department: string;
  region: string;
  schedule: string;
  employment_type: 'full' | 'part' | 'intern' | string;
  image: string;
  is_active: boolean;
  order_id: number;
};

export type TVacancyDetail = {
  id: number;
  vacancy: TVacancy;
  header_image: string | null;
  header_title: string;
  duties_text: string;
  duties_list: string[] | string;
  candidate_text: string;
  candidate_list: string[] | string;
  offer_text: string;
  offer_list: string[] | string;
  hr_email: string;
  contact_text: string;
};

export type VacancyCrumbData = {
  title: string;
};
