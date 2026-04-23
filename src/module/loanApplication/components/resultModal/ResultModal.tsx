import styles from './ResultNode.module.scss';
import { type FC } from 'react';
import type { ModalProps } from '../../types';
import { Typography } from '@/ui';

export const ResultModal: FC<ModalProps> = ({ type, title, subtitle }) => {
  return (
    <div className={styles.wrap}>
      <div
        className={`${styles.icon} ${type === 'success' ? styles.success : styles.error}`}
        aria-hidden
      />

      <div>
        <Typography variant='subTitle' weight='700' color='black'>
          {title}
        </Typography>

        <Typography variant='subTitle2' weight='400' color='greyTitle'>
          {subtitle}
        </Typography>
      </div>
    </div>
  );
};
