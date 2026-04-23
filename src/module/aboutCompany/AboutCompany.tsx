import { History } from './components/history/History';
import { Certificate } from './components/certificates/Certificates';
import { Managers } from './components/managers/Managers';
import { Vacancies } from './components/vacancies/Vacancies';
import { type FC } from 'react';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { ReviewBlockUI } from '@/ui/reviewBlockUI/view/ReviewBlock';
import { CompanyMission } from '@/ui/companyMission/CompanyMission';
import { HeroBlock } from '@/ui/heroBlock/view/HeroBlock';
import { useReviews } from '../home/api/useHome';
import { useAboutCompany } from './api/useAboutCompany';
import { useHome } from '../home/api/useHome';
import { ContactsBlock } from '../home/components/contacts/ContactsBlock';
import { useTranslation } from 'react-i18next';

export const AboutCompany: FC = () => {
  const { t } = useTranslation();
  const home = useHome();
  const {
    data: reviews = [],
    isLoading: reviewsLoading,
    error: reviewsError,
  } = useReviews();
  const about = useAboutCompany();

  const heroArr = {
    title: 'О компании ОАО МФК "Абийр Финанс"',
    subtitle:
      'Более 10 лет мы помогаем людям и бизнесу достигать финансовых целей',
  };

  return (
    <>
      <HeroBlock item={heroArr} />
      <QueryBlock
        isLoading={home.isLoading}
        error={home.error}
        errorText={t('error.errorMsg')}
      >
        <CompanyMission comMission={home.companyMission} />
      </QueryBlock>

      <QueryBlock
        isLoading={about.isLoading}
        error={about.error}
        errorText={t('error.errorMsg')}
      >
        <>
          <History history={about.history} />
          <Certificate certificates={about.certificates} />
          <Managers rulers={about.rulers} />
        </>
      </QueryBlock>
      <QueryBlock
        isLoading={reviewsLoading}
        error={reviewsError}
        errorText={t('error.errorMsg')}
      >
        <ReviewBlockUI reviews={reviews} />
      </QueryBlock>
      <Vacancies />
      <ContactsBlock />
    </>
  );
};
