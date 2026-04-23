import styles from './Credits.module.scss';
import { type FC, useMemo, useState } from 'react';
import { CreditCard } from '@/ui/cards/creditCard/view/CreditCard';
import { MultiContainer, HeroBlock } from '@/ui';
import { HowGetCredit } from '@/ui/howGetCredit/view/HowGetCredit';
import { OffersSlider } from '@/ui/offersSlider/view/OffersSlider';
import { Filter } from '@/ui/filter/view/Filter';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { ContactsBlock } from '../home/components/contacts/ContactsBlock';
import { useCredits, useCreditsSteps } from './api/useCredits';
import { usePromotions } from '../home/api/useHome';
import { useTranslation } from 'react-i18next';

export const Credits: FC = () => {
  const { t } = useTranslation();
  const [filterType, setFilterType] = useState<'individual' | 'legal'>(
    'individual',
  );
  const {
    data: credits = [],
    isLoading: creditsLoading,
    error: creditsError,
  } = useCredits();
  const {
    data: creditStep = [],
    isLoading: stepsLoading,
    error: stepsError,
  } = useCreditsSteps();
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

  const heroArr = {
    title: 'Кредит физическим и юридическим лицам',
    subtitle:
      'Кредиты для личных нужд и бизнеса с быстрым оформлением, выгодными условиями и индивидуальным подходом.',
  };

  const filteredData = useMemo(
    () => credits.filter((item) => item.type === filterType),
    [credits, filterType],
  );

  return (
    <>
      <HeroBlock item={heroArr} />
      <section>
        <MultiContainer>
          <Filter
            value={filterType}
            onChange={(val) => setFilterType(val)}
            options={[
              { value: 'individual', label: 'Физическим лицам' },
              { value: 'legal', label: 'Юридическим лицам' },
            ]}
          />

          <QueryBlock
            isLoading={creditsLoading}
            error={creditsError}
            errorText={t('error.errorMsg')}
          >
            <div className={styles.cardsWrapper}>
              {filteredData.map((card) => (
                <CreditCard key={card.id} item={card} />
              ))}
            </div>
          </QueryBlock>
        </MultiContainer>
      </section>
      <QueryBlock
        isLoading={stepsLoading}
        error={stepsError}
        errorText={t('error.errorMsg')}
      >
        <HowGetCredit steps={creditStep} />
      </QueryBlock>
      <QueryBlock
        isLoading={promotionsLoading}
        error={promotionsError}
        errorText={t('error.errorMsg')}
      >
        <OffersSlider slides={slides} showTitle />
      </QueryBlock>
      <ContactsBlock />
    </>
  );
};
