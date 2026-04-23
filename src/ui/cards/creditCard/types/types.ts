export type CreditType = 'individual' | 'legal';

export type CreditCardItem = {
  title: string;
  text: string;
  type: CreditType;
  slug: string;
};

export type CreditCardProps = {
  item: CreditCardItem;
};
