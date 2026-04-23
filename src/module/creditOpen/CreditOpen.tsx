import { ConsumerCredit } from './components/consumerCredit/ConsumerCredit';
import { CreditCalculator } from '../creditCalculator/view/CreditCalc';
import { useEffect, type FC } from 'react';
import { HeroBlock } from '@/ui';
import { TermsCredit } from './components/termsCredit/TermsCredit';
import { ContactsBlock } from '../home/components/contacts/ContactsBlock';
import { useCredits } from '../credits/api/useCredits';
import { useParams } from 'react-router';
import { useBreadcrumbs } from '@/ui/breadcrumbs/view/BreadcrumbsContext';

export const CreditOpen: FC = () => {
  const { slug } = useParams();
  const { data, isLoading, error } = useCredits();
  const { setItems } = useBreadcrumbs();

  const currentCredit = data?.find((credit) => credit.slug === slug);
  useEffect(() => {
    if (!currentCredit) return;

    setItems([
      { label: 'Главная', to: '/' },
      { label: 'Кредиты', to: '/credits' },
      { label: currentCredit.title },
    ]);
    return () => setItems(null);
  }, [currentCredit, setItems]);

  if (isLoading) return <div>Loading...</div>;
  if (error || !data) return <div>Ошибка загрузки</div>;
  if (!currentCredit) return <div>Кредит не найден</div>;

  const heroArr = {
    title: currentCredit.title,
    subtitle: 'Займы для личных нужд и крупных покупок',
  };

  return (
    <div>
      <HeroBlock item={heroArr} />
      <ConsumerCredit />
      <TermsCredit />
      <CreditCalculator />
      <ContactsBlock />
    </div>
  );
};
