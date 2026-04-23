import { AllCards } from './components/allCards/AllCards';
import { NotFindVac } from '../../ui/notFindVac/NotFindVac';
import type { FC } from 'react';
import { HeroBlock } from '@/ui';
import { WhyWorkBlockUI } from '@/ui/whyWorkOAO/WhyWorkBlockUI';
import { useTranslation } from 'react-i18next';

export const Vacancies: FC = () => {
  const { t } = useTranslation();

  const heroArr = {
    title: t('vacancy.heroTitle'),
    subtitle: t('vacancy.heroSubtitle'),
  };

  return (
    <>
      <HeroBlock item={heroArr} />
      <AllCards />
      <WhyWorkBlockUI />
      <NotFindVac />
    </>
  );
};
