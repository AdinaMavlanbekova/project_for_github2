import { CardLocation } from './components/cardLocation/CardLocation';
import { MainCard } from './components/mainCard/MainCard';
import styles from './Contacts.module.scss';
import { useContacts } from './api/useContacts';
import { type FC, useMemo } from 'react';
import type { LocationItem } from './types';
import { MultiContainer, Typography } from '@/ui';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { HeroBlock } from '@/ui/heroBlock/view/HeroBlock';
import { ContactsBlock } from '../home/components/contacts/ContactsBlock';

export const Contacts: FC = () => {
  const { data: offices = [], isLoading, error } = useContacts();

  const toNum = (v: unknown): number | null => {
    if (v === null || v === undefined || v === '') return null;
    const n = typeof v === 'number' ? v : Number(v);
    return Number.isFinite(n) ? n : null;
  };

  const locationsData: LocationItem[] = useMemo(() => {
    return (offices ?? []).map((o) => ({
      city: o.name,
      address: o.address,
      phone: o.phone,
      email: o.email,
      working_hours: o.working_hours,
      latitude: toNum(o.latitude),
      longitude: toNum(o.longitude),
    }));
  }, [offices]);

  const mainOffice = locationsData[0];
  const regionalOffices = locationsData.slice(1);

  const heroArr = {
    title: 'Контакты',
    subtitle: 'Свяжитесь с нами любым удобным способом',
  };

  return (
    <section>
      <HeroBlock item={heroArr} />
      <MultiContainer>
        <QueryBlock
          isLoading={isLoading}
          error={error}
          errorText='Офисы временно недоступны. Попробуйте позже.'
        >
          <section id='mainOffice'>
            <div className={styles.regTitle}>
              <Typography variant='h2' weight='700' color='black'>
                Главный офис
              </Typography>
              <Typography variant='title' weight='500' color='greyTitle'>
                Центральный офис в Бишкеке с полным спектором услуг
              </Typography>
            </div>

            {mainOffice && <MainCard item={mainOffice} />}
          </section>

          <section className={styles.cardWrapper} id='regOffice'>
            <div className={styles.regTitle}>
              <Typography variant='h2' weight='700' color='black'>
                Региональные офисы
              </Typography>
              <Typography variant='title' weight='500' color='greyTitle'>
                Наша сеть офисов охватывает основные города Кыргызстана
              </Typography>
            </div>

            {regionalOffices.map((item, idx) => (
              <CardLocation key={`${item.city}-${idx}`} item={item} />
            ))}
          </section>
        </QueryBlock>
        <ContactsBlock />
      </MultiContainer>
    </section>
  );
};
