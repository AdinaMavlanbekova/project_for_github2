import styles from './NewsCard.module.scss';
import { type FC } from 'react';
import type { NewsCardProps } from '../types/types';
import { Typography } from '@/ui/typography/view/Typography';
import { CustomButton } from '@/ui/buttons/view/CustomButton';
import { IconNews, IconNextButton } from '@/assets/icons';
import { useTranslation } from 'react-i18next';

export const NewsCard: FC<NewsCardProps> = ({ item }) => {
  const { t } = useTranslation();

  return (
    <div className={styles.cardWrapper}>
      <div className={styles.img}>
        <img src={item.img} alt={item.title} />
      </div>
      <div className={styles.desc}>
        <Typography
          className={styles.date}
          variant='smallText'
          weight='500'
          color='greyTitle'
        >
          <IconNews />
          {item.date}
        </Typography>
        <Typography
          className={styles.title}
          variant='title3'
          weight='600'
          color='black'
        >
          {item.title}
        </Typography>
        <Typography
          className={styles.text}
          variant='text'
          weight='400'
          color='greyTitle'
        >
          {item.text}
        </Typography>

        <CustomButton variant='newsBlue'>
          <Typography
            className={styles.button}
            variant='bodySmallText'
            weight='500'
            color='white'
          >
            {t('btn.readMore')}
            <IconNextButton />
          </Typography>
        </CustomButton>
      </div>
    </div>
  );
};
