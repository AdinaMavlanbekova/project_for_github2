export type NewsItem = {
  img: string;
  date: string;
  title: string;
  text: string;
};

export type NewsCardProps = {
  item: NewsItem;
};
