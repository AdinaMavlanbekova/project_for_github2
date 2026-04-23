import styles from './Loader.module.scss';
import type { FC } from 'react';

export const Loader: FC = () => {
  return (
    <div className={styles.wrapper} role='status' aria-label='Загрузка'>
      <span className={styles.loader} />
    </div>
  );
};
