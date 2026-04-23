import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import type { Lang } from '../../types/types';
import { CustomButton, Typography } from '@/ui';
import styles from './Language.module.scss';

const LANGS: Lang[] = ['ru', 'ky', 'en'];

export const Language: FC = () => {
  const { i18n } = useTranslation();
  const activeLang = (i18n.resolvedLanguage?.split('-')[0] ?? 'ru') as Lang;

  return (
    <div className={styles.lang}>
      {LANGS.map((lang) => (
        <CustomButton
          key={lang}
          variant='langChange'
          onClick={() => i18n.changeLanguage(lang)}
          className={activeLang === lang ? styles.active : ''}
        >
          <Typography
            variant='smallText2'
            weight='400'
            color={activeLang === lang ? 'white' : 'black'}
          >
            {lang.toUpperCase()}
          </Typography>
        </CustomButton>
      ))}
    </div>
  );
};
