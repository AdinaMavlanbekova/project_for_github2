export type HeroItem = {
  title: string;
  active?: string;
  subtitle?: string;
  city?: string;
  grafik?: string;
  date?: string;
};

export type HeroBlockProps = {
  item: HeroItem;
  left?: boolean;
};
