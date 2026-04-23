import styles from './MainCard.module.scss';
import { Map } from '../map/Map';
import { type FC } from 'react';
import type { LocationItem } from '../../types';
import { CustomButton, Typography } from '@/ui';
import { IconGoogleNav } from '@/assets/icons';

export const MainCard: FC<{ item: LocationItem }> = ({ item }) => {
  const fields = [
    { label: 'Телефон', value: item.phone },
    { label: 'Адрес', value: item.address },
    { label: 'Email', value: item.email },
    { label: 'Режим работы', value: item.working_hours },
  ];

  const mapLink = `https://www.google.com/maps?q=${encodeURIComponent(item.address)}`;

  return (
    <section className={styles.cardWrapper}>
      <div className={styles.info}>
        {fields.map((field, i) => (
          <div className={styles.block} key={i}>
            <Typography variant='subTitle' weight='500' color='black'>
              {field.label}
            </Typography>
            <Typography
              variant='bodySmallText'
              weight='400'
              color='greyTitle'
              className={styles.preline}
            >
              {field.value}
            </Typography>
          </div>
        ))}
      </div>

      <div className={styles.mapWrapper}>
        <Map lat={item.latitude} lng={item.longitude} address={item.address} />
        <CustomButton
          className={styles.button}
          variant='whiteDownload'
          onClick={() => window.open(mapLink, '_blank')}
        >
          <IconGoogleNav />
          Google карта
        </CustomButton>
      </div>
    </section>
  );
};
