export type Credit = {
  id: string;
  title: string;
  items: string[];
  extraTitle?: string;
  extraText?: string;
  file?: string;
};

export type CreditDetail = {
  id: number;
  slug: string;
  detail_banner: string | null;
  advantages_title: string;
  blocks: Credit[];
};
