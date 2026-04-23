export type Review = {
  id: number;
  author_name: string;
  review_text: string;
};

export type Props = {
  reviews: Review[];
};
