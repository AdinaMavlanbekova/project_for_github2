import { type FC, useState } from 'react';
import { CustomButton } from '@/ui';
import { useAccessibility } from '@/utils/hooks/useAccessibility';
import styles from '../../AccessibilityPanel.module.scss';

export const FontSizeSection: FC = () => {
  const { isAccessible, toggleAccessible, increaseFont, decreaseFont } =
    useAccessibility();

  const [activeButton, setActiveButton] = useState<string | null>(null);

  return (
    <div className={styles.group}>
      Размер шрифта
      <div className={styles.row}>
        <CustomButton
          variant='accessButton'
          className={activeButton === 'decrease' ? styles.active : ''}
          onClick={() => {
            if (!isAccessible) toggleAccessible();
            decreaseFont();
            setActiveButton('decrease');
          }}
        >
          A-
        </CustomButton>

        <CustomButton
          variant='accessButton'
          className={activeButton === 'increase' ? styles.active : ''}
          onClick={() => {
            if (!isAccessible) toggleAccessible();
            increaseFont();
            setActiveButton('increase');
          }}
        >
          A+
        </CustomButton>
      </div>
    </div>
  );
};
