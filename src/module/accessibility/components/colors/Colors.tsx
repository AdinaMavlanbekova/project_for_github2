import { useAccessibility } from '@/utils/hooks/useAccessibility';
import type { FC } from 'react';
import styles from './Colors.module.scss';
import { CustomButton } from '@/ui';

export const ColorsSection: FC = () => {
  const { isAccessible, toggleAccessible, setColorScheme } = useAccessibility();

  return (
    <div className={styles.group}>
      Цвета сайта
      <div className={styles.row}>
        <CustomButton
          variant='accessButton'
          className={styles.colorBtnWhite}
          onClick={() => {
            if (!isAccessible) toggleAccessible();
            setColorScheme('blackOnWhite');
          }}
        >
          Ц
        </CustomButton>

        <CustomButton
          variant='accessButton'
          className={styles.colorBtnBlack}
          onClick={() => {
            if (!isAccessible) toggleAccessible();
            setColorScheme('whiteOnBlack');
          }}
        >
          Ц
        </CustomButton>

        <CustomButton
          variant='accessButton'
          className={styles.colorBtnBlue}
          onClick={() => {
            if (!isAccessible) toggleAccessible();
            setColorScheme('blackOnBlue');
          }}
        >
          Ц
        </CustomButton>
      </div>
    </div>
  );
};
