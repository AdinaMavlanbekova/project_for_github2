import styles from './HeroBlock.module.scss';
import { Typography } from '../../typography/view/Typography';
import { MultiContainer } from '../../multiContainer/view/MultiContainer';
import type { FC } from 'react';
import type { HeroBlockProps } from '../types/types';
import { IconCalendar, IconClockLine, IconLocaleBlack } from '@/assets/icons';

export const HeroBlock: FC<HeroBlockProps> = ({ item, left }) => {
  return (
    <section className={styles.bgc}>
      <MultiContainer>
        <div className={styles.innerDispley}>
          <div className={`${styles.content} ${left ? styles.left : ''}`}>
            {item.active && (
              <div className={styles.active}>
                <Typography variant='smallText' weight='400' color='white'>
                  {item.active}
                </Typography>
              </div>
            )}

            <Typography
              className={styles.title}
              variant='h1'
              weight='700'
              color='white'
            >
              {item.title}
            </Typography>

            {item.subtitle && (
              <Typography
                className={styles.subtitle}
                variant='h4'
                weight='500'
                color='white'
              >
                {item.subtitle}
              </Typography>
            )}

            <div className={styles.icons}>
              {item.city && (
                <Typography
                  className={`${styles.icon} ${styles.whiteIcon}`}
                  variant='mainText'
                  weight='400'
                  color='white'
                >
                  <IconLocaleBlack /> {item.city}
                </Typography>
              )}
              {item.grafik && (
                <Typography
                  className={`${styles.icon} ${styles.whiteIcon}`}
                  variant='mainText'
                  weight='400'
                  color='white'
                >
                  <IconClockLine />
                  {item.grafik}
                </Typography>
              )}
              {item.date && (
                <Typography
                  className={styles.icon}
                  variant='mainText'
                  weight='400'
                  color='white'
                >
                  <IconCalendar /> {item.date}
                </Typography>
              )}
            </div>
          </div>
        </div>
      </MultiContainer>
    </section>
  );
};
