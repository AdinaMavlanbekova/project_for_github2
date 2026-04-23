import { ReadyStart } from './components/readyStart/ReadyStart';
import { StartSwiper } from './components/startSwiper/StartSwiper';
import { CreditCalculator } from '../creditCalculator/view/CreditCalc';
import { NewsEvents } from './components/news/NewsEvents';
import { useHome, usePromotions, useReviews } from './api/useHome';
import { ReviewBlockUI } from '@/ui/reviewBlockUI/view/ReviewBlock';
import { OffersSlider } from '@/ui/offersSlider/view/OffersSlider';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { ChooseUs } from '@/module/home/components/chooseUs/ChooseUs.tsx';
import { CompanyMission } from '@/ui/companyMission/CompanyMission';
import { ExchangeRate } from './components/exchangeRate/ExchangeRate';
import { ContactsBlock } from './components/contacts/ContactsBlock';
import { useTranslation } from 'react-i18next';

export const HomeModules = () => {
  const { t } = useTranslation();
  const home = useHome();

  const {
    data: reviews = [],
    isLoading: reviewsLoading,
    error: reviewsError,
  } = useReviews();
  const {
    data: promotions = [],
    isLoading: promotionsLoading,
    error: promotionsError,
  } = usePromotions();

  const slides = promotions.map((p) => ({
    id: p.id,
    title: p.title ?? 'not found',
    image: p.image,
  }));

  return (
    <>
      <StartSwiper mainSlide={home.mainSlaid} />
      <CompanyMission comMission={home.companyMission} />
      <ExchangeRate />
      <CreditCalculator />
      <ChooseUs chooseUs={home.chooseUs} />
      <NewsEvents />
      <QueryBlock
        isLoading={promotionsLoading}
        error={promotionsError}
        errorText={t('error.errorMsg')}
      >
        <OffersSlider slides={slides} showTitle />
      </QueryBlock>

      <ReadyStart />

      <QueryBlock
        isLoading={reviewsLoading}
        error={reviewsError}
        errorText={t('error.errorMsg')}
      >
        <ReviewBlockUI reviews={reviews} />
      </QueryBlock>
      <ContactsBlock />
    </>
  );
};
