import type { FC } from 'react';
import { CustomButton } from '@/ui';
import styles from './AccesModal.module.scss';
import { useAccessibility } from '@/utils/hooks/useAccessibility';

export const AccesModal: FC = () => {
  const {
    isAccessible,
    toggleAccessible,
    resetAccessibility,
    letterSpacing,
    setLetterSpacing,
    lineHeight,
    setLineHeight,
    fontFamilyMode,
    setFontFamilyMode,
    embeddedEnabled,
    setEmbeddedEnabled,
  } = useAccessibility();

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Настройки</h2>

      <div className={styles.block}>
        <div className={styles.blockTitle}>Межбуквенное расстояние</div>
        <div className={styles.row}>
          <CustomButton
            variant='accessButton'
            className={letterSpacing === 'standard' ? styles.active : ''}
            onClick={() => {
              if (!isAccessible) toggleAccessible();
              setLetterSpacing('standard');
            }}
          >
            Стандартный
          </CustomButton>
          <CustomButton
            variant='accessButton'
            className={letterSpacing === 'medium' ? styles.active : ''}
            onClick={() => {
              if (!isAccessible) toggleAccessible();
              setLetterSpacing('medium');
            }}
          >
            Средний
          </CustomButton>
          <CustomButton
            variant='accessButton'
            className={letterSpacing === 'large' ? styles.active : ''}
            onClick={() => {
              if (!isAccessible) toggleAccessible();
              setLetterSpacing('large');
            }}
          >
            Большой
          </CustomButton>
        </div>
      </div>

      <div className={styles.block}>
        <div className={styles.blockTitle}>Межстрочный интервал</div>
        <div className={styles.row}>
          <CustomButton
            variant='accessButton'
            className={lineHeight === 'standard' ? styles.active : ''}
            onClick={() => {
              if (!isAccessible) toggleAccessible();
              setLineHeight('standard');
            }}
          >
            Стандартный
          </CustomButton>
          <CustomButton
            variant='accessButton'
            className={lineHeight === 'medium' ? styles.active : ''}
            onClick={() => {
              if (!isAccessible) toggleAccessible();
              setLineHeight('medium');
            }}
          >
            Средний
          </CustomButton>
          <CustomButton
            variant='accessButton'
            className={lineHeight === 'large' ? styles.active : ''}
            onClick={() => {
              if (!isAccessible) toggleAccessible();
              setLineHeight('large');
            }}
          >
            Большой
          </CustomButton>
        </div>
      </div>

      <div className={styles.block}>
        <div className={styles.blockTitle}>Шрифт</div>
        <div className={styles.row}>
          <CustomButton
            variant='accessButton'
            className={fontFamilyMode === 'sans' ? styles.active : ''}
            onClick={() => {
              if (!isAccessible) toggleAccessible();
              setFontFamilyMode('sans');
            }}
          >
            Без засечек
          </CustomButton>
          <CustomButton
            variant='accessButton'
            className={fontFamilyMode === 'serif' ? styles.active : ''}
            onClick={() => {
              if (!isAccessible) toggleAccessible();
              setFontFamilyMode('serif');
            }}
          >
            С засечками
          </CustomButton>
        </div>
      </div>

      <div className={styles.block}>
        <div className={styles.blockTitle}>
          Встроенные элементы (Видео, карты и т.д.)
        </div>
        <div className={styles.row}>
          <CustomButton
            variant='accessButton'
            className={embeddedEnabled ? styles.active : ''}
            onClick={() => {
              if (!isAccessible) toggleAccessible();
              setEmbeddedEnabled(true);
            }}
          >
            Включить
          </CustomButton>
          <CustomButton
            variant='accessButton'
            className={!embeddedEnabled ? styles.active : ''}
            onClick={() => {
              if (!isAccessible) toggleAccessible();
              setEmbeddedEnabled(false);
            }}
          >
            Выключить
          </CustomButton>
        </div>
      </div>

      <div className={styles.footer}>
        <CustomButton
          variant='accessButton'
          className={styles.resetBtn}
          onClick={() => {
            resetAccessibility();
            // если надо - оставь режим доступности включённым:
            // toggleAccessible();
          }}
        >
          Сбросить настройки
        </CustomButton>
      </div>
    </div>
  );
};
