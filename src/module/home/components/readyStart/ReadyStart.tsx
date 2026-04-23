import styles from './ReadyStart.module.scss';
import { type FC, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { CustomButton, MultiContainer, Typography } from '@/ui';
import { IconWhatsApp } from '@/assets/icons';
import { useHome } from '../../api/useHome';
import { formatKgPhone } from '@/utils/helpers/normalizePhone';

export const ReadyStart: FC = () => {
  const { t } = useTranslation();

  const home = useHome();

  const waContact = useMemo(
    () => home.contacts.find((c) => c.whatsapp_number),
    [home.contacts],
  );

  const whatsappRaw = waContact?.whatsapp_number ?? '';
  const whatsappDisplay = formatKgPhone(whatsappRaw);

  const message = 'Здравствуйте! Хочу узнать о кредитных продуктах.';
  const waLink = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(message)}`;

  return (
    <section className={styles.backgroundColor}>
      <MultiContainer className={styles.wrapper}>
        <div className={styles.title}>
          <Typography color='white' variant='title' weight={'700'}>
            {t('home.readyStart')}
          </Typography>
          <Typography color='white' variant='subTitle' weight={'500'}>
            {t('home.readyStart2')}
          </Typography>
        </div>
        <div className={styles.whatsApp}>
          <a
            href={waLink}
            target='_blank'
            rel='noopener noreferrer'
            className={styles.whatsappLink}
          >
            <CustomButton variant='whatsApp'>
              <span className={styles.icon}>
                <IconWhatsApp />
                <Typography
                  variant='bodySmallText'
                  weight={'600'}
                  color='black'
                >
                  {whatsappDisplay}
                </Typography>
              </span>
            </CustomButton>
          </a>
        </div>
      </MultiContainer>
    </section>
  );
};
