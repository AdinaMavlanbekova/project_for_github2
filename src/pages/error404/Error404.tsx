import styles from './Error404.module.scss';
import { useNavigate } from 'react-router-dom';
import type { FC } from 'react';
import { MultiContainer, Typography } from '@/ui';
import { Icon404, IconCable, IconErrorStars } from '@/assets/icons';

const Error404: FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className={styles.errorWrapper}>
      <div className={styles.error404}>
        <Icon404 />
      </div>
      <div className={styles.wrap}>
        <div className={styles.line} />
        <div className={styles.stars}>
          <IconErrorStars />
        </div>
        <div className={styles.right}>
          <div className={styles.lineShort} />
          <IconCable />
        </div>
      </div>

      <MultiContainer className={styles.text}>
        <Typography variant='h2' weight='700' color='black'>
          Эта страница не найдена
        </Typography>

        <Typography variant='title' weight='500' color='greyTitle'>
          Кажется, что-то пошло не так. Страница, которую вы запрашиваете, не
          существует. Возможно, она была удалена, устарела или адрес был введён
          неверно.
        </Typography>

        <button onClick={handleBack} className={styles.backButton}>
          Перейти на главную
        </button>
      </MultiContainer>
    </div>
  );
};

export default Error404;
