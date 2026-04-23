import styles from './HowGetCredit.module.scss';
import type { FC } from 'react';
import type { HowGetCreditProps } from '../type/types';
import { MultiContainer } from '@/ui/multiContainer/view/MultiContainer';
import { Typography } from '@/ui/typography/view/Typography';

export const HowGetCredit: FC<HowGetCreditProps> = ({ steps }) => {
  return (
    <section className={styles.bgc}>
      <MultiContainer>
        <div className={styles.title}>
          <Typography variant='h2' weight='700' color='white'>
            Как получить кредит
          </Typography>
          <Typography variant='title' weight='500' color='white'>
            Простой процесс оформления кредита в 4 шагах
          </Typography>
        </div>

        <div className={styles.cardWrapper}>
          {steps.map((card, idx) => (
            <div className={styles.card} key={card.id ?? idx}>
              <Typography
                className={styles.number}
                variant='h3'
                weight='500'
                color='black'
              >
                {String(idx + 1).padStart(2, '0')}
              </Typography>
              <Typography
                className={styles.subtitle}
                variant='text'
                weight='600'
                color='white'
              >
                {card.title}
              </Typography>
              <Typography
                className={styles.text}
                variant='bodySmallText'
                weight='500'
                color='white'
              >
                {card.text}
              </Typography>
            </div>
          ))}
        </div>
      </MultiContainer>
    </section>
  );
};
