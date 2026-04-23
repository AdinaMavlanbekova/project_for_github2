export type PromotionDto = {
  id: number;
  title?: string | null;
  image: string;
};

export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export interface IMainSlide {
  id: number;
  image: string;
  title: string;
}
export interface ICompanyMission {
  id: number;
  title: string;
  text: string;
}
export interface IWhyChooseUs {
  id: number;
  title: string;
  text: string;
}
export interface IHomeContacts {
  id: number;
  title: string;
  connection: string;
  text: string;
  whatsapp_number: string;
}
export interface IHomeResponse {
  mainSlaid: IMainSlide[];
  companyMission: ICompanyMission[];
  whyChooseUs: IWhyChooseUs[];
  contacts: IHomeContacts[];
}
export interface IHomeState {
  mainSlaid: IHomeResponse['mainSlaid'];
  companyMission: IHomeResponse['companyMission'];
  chooseUs: IHomeResponse['whyChooseUs'];
  contacts: IHomeResponse['contacts'];
  isLoading: boolean;
  error: string | null;
  fetchAbout: () => Promise<void>;
}
export type CompanyMissionProps = {
  comMission: IHomeResponse['companyMission'];
};
export type WhyChooseUs = {
  chooseUs: IHomeResponse['whyChooseUs'];
};
export type TContacts = {
  contacts: IHomeResponse['contacts'];
};
export type TMainSlaid = {
  mainSlaid: IHomeResponse['mainSlaid'];
};

export type ValuteDto = {
  currency: string;
  buy: string;
  sell: string;
  cash_updated_at: string;
  nbkr_rate: string;
  nbkr_updated_at: string;
};

export type Review = {
  id: number;
  author_name: string;
  review_text: string;
  rating: number;
  created_at: string;
  status: string;
};
