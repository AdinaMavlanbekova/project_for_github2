export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  className?: string;
  rootLabel?: string;
}

export type VacancyTitleResponse = {
  header_title?: string | null;
  vacancy: {
    title: string;
  };
};

export type BreadcrumbsContextValue = {
  items: BreadcrumbItem[] | null;
  setItems: (items: BreadcrumbItem[] | null) => void;
};
