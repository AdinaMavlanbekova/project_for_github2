import styles from './FooterInfo.module.scss';
import { type FC, useMemo } from 'react';
import { MultiContainer, Typography } from '@/ui';
import { IconWhatsApp } from '@/assets/icons';
import { IconGeeks } from '@/assets/icons/IconGeeks.tsx';
import { geeksLink } from '@/utils/constants/constants';
import { useHome } from '@/module/home/api/useHome';
import { useCreditSettings } from '@/module/creditCalculator/api/useCreditCalculator';
import { fmt } from '@/utils/constants/constants';

export const FooterInfo: FC = () => {
  const home = useHome();
  const { data: settings } = useCreditSettings();

  const minAmount = Number(settings?.min_amount ?? 0);
  const maxAmount = Number(settings?.max_amount ?? 0);
  const nominalRate = Number(settings?.default_nominal_rate ?? 0);

  const waContact = useMemo(
    () => home.contacts.find((c) => c.whatsapp_number),
    [home.contacts],
  );

  const whatsappRaw = waContact?.whatsapp_number ?? '';

  const message = 'Здравствуйте! Хочу узнать о кредитных продуктах.';
  const waLink = `https://wa.me/${whatsappRaw}?text=${encodeURIComponent(message)}`;
  const allowedTerms = settings?.allowed_terms ?? [];

  const minTerm = allowedTerms.length ? Math.min(...allowedTerms) : 0;
  const maxTerm = allowedTerms.length ? Math.max(...allowedTerms) : 0;

  return (
    <div>
      <MultiContainer>
        <div>
          <div className={styles.blockInfo}>
            {settings && (
              <Typography variant='smallText' weight='400' color='greyTitle'>
                Процентные ставки от {nominalRate}% годовых. Сумма займа от{' '}
                {fmt(minAmount)} до {fmt(maxAmount)} сом
              </Typography>
            )}

            {allowedTerms.length > 0 && (
              <Typography variant='smallText' weight='400' color='greyTitle'>
                Срок займа от {minTerm} до {maxTerm} месяцев
              </Typography>
            )}

            <Typography variant='smallText' weight='400' color='greyTitle'>
              Член ассоциации МФО КР Участник системы гарантирования депозитов
            </Typography>
          </div>
          <hr className={styles.hr} />

          <div className={styles.icon}>
            <a
              href={waLink}
              target='_blank'
              rel='noopener noreferrer'
              className={styles.whatsappLink}
            >
              <IconWhatsApp />
            </a>
            <Typography
              className={styles.iconText}
              variant='bodySmallText'
              weight='400'
              color='greyTitle'
            >
              Лицензия НБ КР №123 от 01.01.2020 © 2024 ОАО МФК "Абийир Финанс".
              Все права защищены.
            </Typography>
          </div>
        </div>
      </MultiContainer>
      <div className={styles.geeksLink}>
        <a className={styles.geeksLink} href={geeksLink}>
          MADE BY GEEKS
        </a>
        <IconGeeks />
      </div>
    </div>
  );
};
