import { type FC } from 'react';
import type { LoadingProps } from './types';
import style from './Loading.module.scss';
import { Logo } from '@/assets/images';

export const Loading: FC<LoadingProps> = ({ hidden = false }) => {
  return (
    <div className={`${style.wrapper} ${hidden ? style.hidden : ''}`.trim()}>
      <div className={style.logo}>
        <img src={Logo} alt='logo' />
      </div>
    </div>
  );
};
