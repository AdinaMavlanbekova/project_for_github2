import styles from './ChooseUs.module.scss';
import { AdvatagesCard } from '@/ui/cards/advantages/view/AdvantagesCards.tsx';
import {
  ChooseUsClock,
  ChooseUsHands,
  ChooseUsPapper,
  ChooseUsShield,
} from '@/assets/images';
import { MultiContainer, Typography } from '@/ui';
import type { WhyChooseUs } from '../../types';
import type { FC } from 'react';

export const ChooseUs: FC<WhyChooseUs> = ({ chooseUs }) => {
  const icons = [ChooseUsClock, ChooseUsShield, ChooseUsPapper, ChooseUsHands];

  const chooseCards = Array.from({ length: 4 }, (_, idx) => {
    const item = chooseUs?.[idx];
    return {
      id: item?.id ?? idx,
      title: item?.title ?? 'Заголовок',
      subtitle: item?.text ?? 'Описание',
      icon: <img src={icons[idx]} alt={item?.title ?? `card-${idx}`} />,
    };
  });

  return (
    <section>
      <MultiContainer className={styles.blockWrapper}>
        <div className={styles.title}>
          <Typography variant={'h2'} weight={'700'} color={'black'}>
            Почему выбирают нас
          </Typography>
          <Typography variant={'title'} weight={'500'} color={'greyTitle'}>
            Абийир Финанс - это динамичность, надёжность, партнёрство <br /> и
            содействие финансовому росту клиентов.
          </Typography>
        </div>
        <div className={styles.cards}>
          <AdvatagesCard array={chooseCards} />
        </div>
      </MultiContainer>
    </section>
  );
};
