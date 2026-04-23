import styles from './CardLocation.module.scss';
import { type FC } from 'react';
import type { LocationItem } from '../../types';
import { Typography } from '@/ui';
import {
  IconBuild,
  IconClockLine,
  IconLocaleBlack,
  IconMailLine,
  IconPhoneLine,
} from '@/assets/icons';

export const CardLocation: FC<{ item: LocationItem }> = ({ item }) => {
  const fields = [
    { icon: <IconLocaleBlack />, value: item.address },
    { icon: <IconPhoneLine />, value: item.phone },
    { icon: <IconMailLine />, value: item.email },
    { icon: <IconClockLine />, value: item.working_hours },
  ];

  return (
    <div className={styles.card}>
      <Typography
        variant='subTitle'
        weight='500'
        color='black'
        className={styles.iconTitle}
      >
        <IconBuild />
        {item.city}
      </Typography>
      {fields.map((field, idx) => (
        <Typography
          key={idx}
          variant='bodySmallText'
          weight='500'
          color='greyTitle'
          className={styles.iconTitle}
        >
          {field.icon}
          {field.value}
        </Typography>
      ))}
    </div>
  );
};
