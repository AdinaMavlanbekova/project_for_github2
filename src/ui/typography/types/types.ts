import type { ReactNode } from 'react';

export interface TypographyProps {
  variant: TVariant;
  className?: string;
  truncate?: number;
  children: ReactNode;
  weight: TVWeight;
  color?: TVColor;
}

export type TVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'title'
  | 'title2'
  | 'title3'
  | 'subTitle'
  | 'subTitle2'
  | 'text'
  | 'mainText'
  | 'bodySmallText'
  | 'smallText'
  | 'smallText2';
export type TVWeight = '300' | '400' | '500' | '600' | '700';
export type TVColor =
  | 'red'
  | 'black'
  | 'secondery'
  | 'white'
  | 'white70'
  | 'white2'
  | 'white3'
  | 'green'
  | 'greyTitle'
  | 'grey1'
  | 'grey2'
  | 'crumbGrey'
  | 'brown'
  | 'blue2'
  | 'blue'
  | 'error';
