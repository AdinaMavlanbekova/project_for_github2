import styles from './CardReviews.module.scss';
import type { FC } from 'react';
import type { CardReviewProps } from '../types/types';
import { Typography } from '@/ui/typography/view/Typography';

export const CardReview: FC<CardReviewProps> = ({ text, name }) => {
  return (
    <div className={styles.cards}>
      <div className={styles.main}>
        <Typography color='black' weight={'300'} variant='bodySmallText'>
          {text}
        </Typography>
      </div>
      <div className={styles.line}></div>
      <div className={styles.name}>
        <Typography color='black' variant='text' weight={'600'}>
          {name}
        </Typography>
      </div>
    </div>
  );
};
