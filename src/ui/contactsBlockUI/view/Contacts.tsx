import styles from './Contacts.module.scss';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';
import { ContactCard, MultiContainer, Typography } from '@/ui';
import { ContactsMail, ContactsPhone, ContactsLocale } from '@/assets/images';
import type { TContacts } from '@/module/home/types';

export const ContactsBlockUI: FC<TContacts> = ({ contacts }) => {
  const { t } = useTranslation();

  const staticMeta = [
    {
      icon: ContactsPhone,
      title: 'Телефоны',
      text1: 'Горячая линия',
      btntext: t('btn.call'),
    },
    {
      icon: ContactsMail,
      title: 'Email',
      text1: 'Общие вопросы',
      btntext: t('btn.write'),
    },
    {
      icon: ContactsLocale,
      title: 'Адрес',
      text1: 'Головной офис',
      btntext: t('btn.allFilials'),
    },
  ] as const;

  const contactsData = staticMeta.map((meta, idx) => {
    const item = contacts?.[idx];
    const value = item?.connection ?? '';

    const hrefByType = (i: number, v: string) => {
      if (i === 0) return `tel:${v.replace(/[^\d+]/g, '')}`;
      if (i === 1) return `mailto:${v}`;
      return '/contacts';
    };

    return {
      id: item?.id ?? idx,
      icon: <img src={meta.icon} alt={meta.title} />,
      title: meta.title,
      text1: meta.text1,
      btntext: meta.btntext,

      text: item?.title ?? '',
      connection: item?.text ?? '',
      href: hrefByType(idx, value),
    };
  });

  return (
    <section>
      <MultiContainer className={styles.contactWrapper}>
        <div className={styles.title}>
          <Typography variant='h2' weight='700' color='black'>
            {t('home.contacts')}
          </Typography>
          <Typography variant='title' weight={'500'} color='greyTitle'>
            {t('home.contacts2')}
          </Typography>
        </div>
        <div className={styles.cards}>
          <ContactCard contacts={contactsData} />
        </div>
      </MultiContainer>
    </section>
  );
};
