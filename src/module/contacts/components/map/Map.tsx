import type { FC } from 'react';
import styles from './Map.module.scss';

export const Map: FC<{
  lat?: number | null;
  lng?: number | null;
  address?: string;
}> = ({ lat, lng, address }) => {
  let src = '';

  if (lat && lng) {
    src = `https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`;
  } else if (address) {
    src = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  } else {
    return <div>Карта недоступна</div>;
  }

  return (
    <iframe
      className={styles.map}
      src={src}
      // width='549'
      // height='296'
      // style={{ border: 0, borderRadius: '12px' }}
      loading='lazy'
      allowFullScreen
      referrerPolicy='no-referrer-when-downgrade'
      title='map'
    />
  );
};
