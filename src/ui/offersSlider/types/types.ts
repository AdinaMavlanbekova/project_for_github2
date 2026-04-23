export type OffersSliderProps = {
  slides: Slide[];
  showCalculator?: boolean;
  onCalculate?: () => void;
  showTitle?: boolean;
};

export type Slide = {
  id: number;
  title: string;
  image: string;
};
