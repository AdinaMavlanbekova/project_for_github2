import type { NewsItem } from '@/module/news/types';

export type NewsCardItem = {
  id: number | string;
  slug: string;
  type: string;
  img: string;
  date: string;
  title: string;
  text: string;
};

export const mapNewsToCard = (n: NewsItem) => ({
  id: n.slug,
  slug: n.slug,
  type: n.news_type,
  img: n.preview_image ?? '',
  date: new Date(n.published_at).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }),
  title: n.title,
  text: n.description,
});
