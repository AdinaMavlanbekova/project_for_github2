import styles from './FooterNav.module.scss';
import { type FC } from 'react';
import { Link } from 'react-router-dom';
import { useContacts } from '@/module/contacts/api/useContacts';
import { IconLocaleBlack, IconMailLine, IconPhoneLine } from '@/assets/icons';
import { MultiContainer, Typography } from '@/ui';
import { Logo } from '@/assets/images';
import { useCredits } from '@/module/credits/api/useCredits';

export const FooterNav: FC = () => {
  const { data: credits = [] } = useCredits();
  const { data: offices = [] } = useContacts();
  const address = offices?.[0]?.address;
  const phone = offices?.[0]?.phone;
  const legalCredits = credits.filter((item) => item.type === 'legal');

  return (
    <MultiContainer>
      <div className={styles.navWrapper}>
        <div className={styles.logo}>
          <Link to='/'>
            <img src={Logo} alt='logo' />
          </Link>
        </div>

        <div className={styles.footerLinks}>
          <div className={styles.support}>
            <Typography variant='text' weight='600' color='black'>
              О компании
            </Typography>

            <Typography
              className={styles.aboutNav}
              variant='bodySmallText'
              weight='600'
              color='greyTitle'
            >
              <Link to='/about#aboutHistory'>История о компан</Link>
              <Link to='/about#companyMission'>Миссия и ценности</Link>
              <Link to='/about#managers'>Партнёры</Link>
              <Link to='/about#aboutVacancies'>Вакансии</Link>
            </Typography>
          </div>

          <div>
            <Typography variant='text' weight='600' color='black'>
              Кредиты
            </Typography>
            <Typography
              className={styles.aboutNav}
              variant='bodySmallText'
              weight='600'
              color='greyTitle'
            >
              {legalCredits.map((credit) => (
                <Link key={credit.id} to={`/credits/${credit.slug}`}>
                  {credit.title}
                </Link>
              ))}
            </Typography>
          </div>
          <div>
            <Typography variant='text' weight='600' color='black'>
              Поддержка
            </Typography>
            <Typography
              className={styles.aboutNav}
              variant='bodySmallText'
              weight='600'
              color='greyTitle'
            >
              <Link to='/support?tab=faq'>FAQ</Link>
              <Link to='/support?tab=doc'>
                Юридическая <br /> информация
              </Link>
            </Typography>
          </div>
          <div>
            <Typography variant='text' weight='600' color='black'>
              Контакты
            </Typography>
            <Typography
              className={styles.aboutNav}
              variant='bodySmallText'
              weight='600'
              color='greyTitle'
            >
              <Link to='/contacts#mainOffice'>Главный офис</Link>
              <Link to='/contacts#regOffice'>
                Региональные <br /> офисы
              </Link>
              <a
                className={styles.ugg}
                href='/contacts#mainOffice'
                onClick={(e) => {
                  e.preventDefault();
                  if (!address) return;
                  window.open(
                    `https://www.google.com/maps?q=${encodeURIComponent(address)}`,
                    '_blank',
                    'noopener,noreferrer',
                  );
                }}
              >
                <IconLocaleBlack />
                {address}
              </a>
              <a href={`tel:${phone}`} className={styles.ugg}>
                <IconPhoneLine />
                {phone}
              </a>
              <Link to='/about' className={styles.ugg}>
                <IconMailLine />
                info@abyir-finance.kg
              </Link>
            </Typography>
          </div>
        </div>
      </div>
      <hr className={styles.hr} />
    </MultiContainer>
  );
};
