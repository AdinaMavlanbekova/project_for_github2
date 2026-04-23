import styles from './WhyWorkBlockUI.module.scss';
import { MultiContainer } from '../multiContainer/view/MultiContainer';
import { Typography } from '../typography/view/Typography';
import type { FC } from 'react';
import { TwoMen } from '@/assets/images';
import { useTranslation } from 'react-i18next';

export const WhyWorkBlockUI: FC = () => {
  const { t } = useTranslation();
  const arr = [
    {
      title: t('vacancy.career'),
      text: t('vacancy.careertext'),
    },
    {
      title: t('vacancy.social'),
      text: t('vacancy.socialText'),
    },
    {
      title: t('vacancy.stable'),
      text: t('vacancy.stableText'),
    },
    {
      title: t('vacancy.professional'),
      text: t('vacancy.professionalText'),
    },
  ];

  return (
    <section>
      <MultiContainer className={styles.blockWrapper}>
        <div className={styles.title}>
          <Typography variant='h2' weight='700' color='black'>
            {t('vacancy.whyTitle')}
          </Typography>
          <Typography variant='title' weight='500' color='greyTitle'>
            {t('vacancy.whySubtitle')}
          </Typography>
        </div>

        <div className={styles.cardWrapper}>
          {arr.map((card, idx) => (
            <div className={styles.card} key={idx}>
              <div className={styles.img}>
                <img src={TwoMen} alt='icon' />
              </div>
              <Typography variant='subTitle' weight='600' color='white'>
                {card.title}
              </Typography>
              <Typography variant='bodySmallText' weight='400' color='white2'>
                {card.text}
              </Typography>
            </div>
          ))}
        </div>
      </MultiContainer>
    </section>
  );
};
