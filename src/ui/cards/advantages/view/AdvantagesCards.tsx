import styles from './AdvantagesCards.module.scss';
import classNames from 'classnames';
import { type FC } from 'react';
import type { AdvatagesCardProps } from '../types/types';
import { Typography } from '@/ui/typography/view/Typography';

export const AdvatagesCard: FC<AdvatagesCardProps> = ({
  array,
  light = false,
}) => {
  return (
    <>
      {array.map((item, idx) => (
        <div
          key={idx}
          className={classNames({
            [styles.card]: !light,
            [styles.lightGradient]: light,
          })}
        >
          <div className={styles.description}>
            <Typography variant='title2' color='white' weight='600'>
              {item.title}
            </Typography>
            <Typography variant='text' color='white' weight='400'>
              {item.subtitle}
            </Typography>
          </div>

          <div className={styles.icon}>{item.icon}</div>
        </div>
      ))}
    </>
  );
};
