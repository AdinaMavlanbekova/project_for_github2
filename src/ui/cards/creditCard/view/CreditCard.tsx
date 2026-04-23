import styles from './CreditCard.module.scss';
import { Link } from 'react-router-dom';
import type { FC } from 'react';
import type { CreditCardProps } from '../types/types';
import { Typography } from '@/ui/typography/view/Typography';
import { CustomButton } from '@/ui/buttons/view/CustomButton';
import { useTranslation } from 'react-i18next';

export const CreditCard: FC<CreditCardProps> = ({ item }) => {
  const { t } = useTranslation();
  const linkPath = `/credits/${item.slug}`;

  return (
    <div className={styles.cardWrapper}>
      <Typography variant='h2' weight='700' color='white'>
        {item.title}
      </Typography>

      <Typography variant='title2' weight='500' color='white2'>
        {item.text}
      </Typography>

      <Link to={linkPath}>
        <CustomButton variant='submitBlue'>
          <Typography variant='bodySmallText' weight='500' color='white'>
            {t('btn.moreDetails')}
          </Typography>
        </CustomButton>
      </Link>
    </div>
  );
};
