import styles from './Vacancies.module.scss';
import type { FC } from 'react';
import type { VacanciesCardProps } from '../type/types';
import { Typography } from '@/ui/typography/view/Typography';
import { IconLocaleBlack, IconNextButton, IconOtdel } from '@/assets/icons';
import { CustomButton } from '@/ui/buttons/view/CustomButton';
import { useTranslation } from 'react-i18next';

export const VacanciesCard: FC<VacanciesCardProps> = ({ item }) => {
  const { t } = useTranslation();
  if (!item) return null;

  const typeKey = (item.employment_type ?? '').trim().toLowerCase();

  const grafikClasses: Record<string, string> = {
    full: styles.grafikGreen,
    part: styles.grafikYellow,
    intern: styles.grafikBlue,
  };

  const grafikClass = grafikClasses[typeKey] ?? '';

  return (
    <div className={styles.card}>
      <div className={styles.cardInner}>
        <Typography
          className={styles.title}
          variant='subTitle'
          weight='700'
          color='black'
        >
          {item.title}
        </Typography>

        <Typography
          className={styles.icons}
          variant='mainText'
          weight='400'
          color='blue2'
        >
          <div className={styles.locale}>
            <IconLocaleBlack />
            {item.region}
          </div>
          <div className={styles.dep}>
            <IconOtdel />
            {item.department}
          </div>
        </Typography>

        <Typography
          variant='bodySmallText'
          weight='400'
          color='black'
          className={styles.subtitle}
        >
          {item.subtitle}
        </Typography>

        <Typography
          className={`${styles.grafik} ${grafikClass}`}
          variant='bodySmallText'
          weight='400'
          color='white'
        >
          {item.schedule}
        </Typography>
      </div>

      <div className={styles.navButton}>
        <CustomButton variant='vacancyGreen'>
          <Typography variant='bodySmallText' weight='500' color='white'>
            {t('btn.moreDetails')}
          </Typography>
          <IconNextButton />
        </CustomButton>
      </div>
    </div>
  );
};
