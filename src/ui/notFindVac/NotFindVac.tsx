import styles from './NotFindVac.module.scss';
import type { FC } from 'react';
import { CustomButton, Typography } from '@/ui';
import { IconColorMail } from '@/assets/icons';
import { useTranslation } from 'react-i18next';

export const NotFindVac: FC = () => {
  const { t } = useTranslation();
  const arr = {
    title: t('vacancy.notFind'),
    text: t('vacancy.sendRes'),
    link: 'info@abyir-finance.kg',
  };

  return (
    <div className={styles.bgc}>
      <div className={styles.titleWidth}>
        <Typography variant='title' weight='700' color='white'>
          {arr.title}
        </Typography>
        <Typography variant='subTitle' weight='500' color='white'>
          {arr.text.split('\n').map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
        </Typography>
      </div>

      <a href={`mailto:${arr.link}`}>
        <CustomButton variant='vacMail'>
          <IconColorMail />
          <Typography variant='text' weight='600' color='black'>
            {arr.link}
          </Typography>
        </CustomButton>
      </a>
    </div>
  );
};
