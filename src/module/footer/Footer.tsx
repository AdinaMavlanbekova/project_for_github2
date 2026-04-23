import styles from './Footer.module.scss';
import { type FC } from 'react';
import { FooterNav } from '@/module/footer/components/footerNav/FooterNav.tsx';
import { FooterInfo } from '@/module/footer/components/footerInfo/FooterInfo.tsx';

export const Footer: FC = () => {
  return (
    <div className={styles.footerColor}>
      <FooterNav />
      <FooterInfo />
    </div>
  );
};
