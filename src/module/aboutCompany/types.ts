export interface IHistoryItem {
  id: number;
  year: number;
  title: string;
  description: string;
  image: string;
  order_id: number;
}

export interface ICertificateItem {
  id: number;
  title: string;
  description: string;
  image: string;
  issue_date: string;
  order_id: number;
}
export interface IRulersItem {
  id: number;
  type: string;
  text: string;
}

export interface IAboutResponse {
  history: IHistoryItem[];
  certificates: ICertificateItem[];
  rulers: IRulersItem[];
}

export interface AboutCompanyState {
  history: IAboutResponse['history'];
  certificates: IAboutResponse['certificates'];
  rulers: IAboutResponse['rulers'];
  isLoading: boolean;
  error: string | null;
  fetchAbout: () => Promise<void>;
}
