export type NewsFilterType = 'news' | 'announcement';

export type NewsItem = {
  slug: string;
  title: string;
  preview_image: string | null;
  published_at: string;
  description: string;
  news_type: NewsFilterType;
};

export type PaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T;
};

export type NewsQueryParams = {
  page: number;
  pageSize?: number;
  type?: NewsFilterType;
};

export type TParams = {
  page: number;
  pageSize: number;
  type?: NewsFilterType;
};
