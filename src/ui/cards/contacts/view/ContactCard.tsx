import styles from './ContactCards.module.scss';
import { type FC } from 'react';
import { Link } from 'react-router-dom';
import type { ContactCardProps } from '../types/types';
import { CustomButton } from '@/ui/buttons/view/CustomButton';
import { Typography } from '@/ui/typography/view/Typography';

export const ContactCard: FC<ContactCardProps> = ({ contacts }) => {
  return (
    <>
      {contacts.map((item, id) => {
        const isInternal = !!item.href && item.href.startsWith('/');

        return (
          <div key={id} className={styles.card}>
            <div className={styles.iconTitle}>
              <div className={styles.icon}>{item.icon}</div>
              <Typography weight='700' variant='subTitle' color='black'>
                {item.title}
              </Typography>
            </div>

            <div className={styles.text}>
              <Typography weight='600' variant='text' color='black'>
                {item.connection}
              </Typography>
              <Typography weight='400' variant='bodySmallText' color='black'>
                {item.text1}
              </Typography>
              <Typography weight='400' variant='bodySmallText' color='black'>
                {item.text}
              </Typography>
            </div>

            <div className={styles.btnWrap}>
              {isInternal ? (
                <Link to={item.href!} className={styles.btnLink}>
                  <CustomButton variant='contactsBlue'>
                    <Typography
                      variant='bodySmallText'
                      weight='500'
                      color='white'
                    >
                      {item.btntext}
                    </Typography>
                  </CustomButton>
                </Link>
              ) : (
                <a
                  className={styles.btnLink}
                  href={item.href ?? '#'}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <CustomButton variant='contactsBlue'>
                    <Typography
                      variant='bodySmallText'
                      weight='500'
                      color='white'
                    >
                      {item.btntext}
                    </Typography>
                  </CustomButton>
                </a>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
};
