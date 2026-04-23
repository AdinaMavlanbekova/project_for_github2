import { Conditions } from './components/conditions/Conditions';
import { useVacancyOpen } from './api/useVacanciesOpen';
import { Vacancies } from '../aboutCompany/components/vacancies/Vacancies';
import { useParams } from 'react-router-dom';
import { useEffect, type FC } from 'react';
import { MultiContainer } from '@/ui';
import { WhyWorkBlockUI } from '@/ui/whyWorkOAO/WhyWorkBlockUI';
import { HeroBlock } from '@/ui/heroBlock/view/HeroBlock';
import { useBreadcrumbs } from '@/ui/breadcrumbs/view/BreadcrumbsContext';
import { ContactsBlock } from '../home/components/contacts/ContactsBlock';

export const VacanciesOpen: FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: item, isLoading, error } = useVacancyOpen(slug);

  const { setItems } = useBreadcrumbs();
  useEffect(() => {
    if (!item) return;

    setItems([
      { label: 'Главная', to: '/' },
      { label: 'Вакансии', to: '/vacancies' },
      { label: item.vacancy.title },
    ]);
    return () => setItems(null);
  }, [item, setItems]);

  if (isLoading) {
    return (
      <MultiContainer>
        <div>Загрузка...</div>
      </MultiContainer>
    );
  }

  if (error) {
    return (
      <MultiContainer className='pageError'>
        <div className='pageError'>
          Вакансия временно недоступна. Попробуйте позже.
          <div style={{ marginTop: 8, opacity: 0.7 }}>{error.message}</div>
        </div>
      </MultiContainer>
    );
  }
  if (!item) return null;

  const heroItem = {
    active: 'открытая вакансия',
    title: item.header_title || item.vacancy.title,
    city: item.vacancy.region,
    grafik: item.vacancy.schedule,
    date: item.vacancy.publication_date
      ? `Опубликовано ${item.vacancy.publication_date}`
      : undefined,
  };

  return (
    <div>
      <HeroBlock item={heroItem} left />
      <Conditions data={item} />
      <WhyWorkBlockUI />
      <Vacancies />
      <ContactsBlock />
    </div>
  );
};
