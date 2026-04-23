import { type FC } from 'react';
import { OffersSlider } from '@/ui/offersSlider/view/OffersSlider';
import type { IHomeResponse } from '../../types';

type Props = {
  mainSlide: IHomeResponse['mainSlaid'];
};

export const StartSwiper: FC<Props> = ({ mainSlide }) => {
  const handleScrollToCalculator = () => {
    const element = document.getElementById('calculator');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div style={{ marginTop: 38 }}>
      <OffersSlider
        slides={mainSlide}
        showCalculator={true}
        onCalculate={handleScrollToCalculator}
      />
    </div>
  );
};
