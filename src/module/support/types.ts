export type FaqItem = {
  id: number;
  question: string;
  answer: string;
  is_active: boolean;
  order: number;
  created_at: string;
};

export interface AcordeonProps {
  items: FaqItem[];
  openId: number | null;
  onToggle: (id: number) => void;
}

export type SupportFilterType = 'faq' | 'doc';
export interface SupportFiltersProps {
  activeType: SupportFilterType;
  onChange: (type: SupportFilterType) => void;
}

export interface DocItem {
  id: number;
  title: string;
  file_size_mb: string;
  format: string;
  link: string;
  description: string;
  file: string;
  file_url: string;
  file_type: string;
  is_active: boolean;
  order: number;
  created_at: string;
}

export interface CardPdfProps {
  docs: DocItem[];
}

export type Options = { enabled?: boolean };
