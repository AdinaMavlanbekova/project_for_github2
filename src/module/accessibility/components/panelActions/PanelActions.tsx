import { type FC, useState } from 'react';
import { CustomButton, Modal } from '@/ui';
import { useAccessibility } from '@/utils/hooks/useAccessibility';
import { IconSettings } from '@/assets/icons';
import { AccesModal } from '../accesModal/AccesModal';
import styles from '../../AccessibilityPanel.module.scss';

interface PanelActionsProps {
  onClose: () => void;
}

export const PanelActions: FC<PanelActionsProps> = ({ onClose }) => {
  const { isAccessible, toggleAccessible, resetAccessibility } =
    useAccessibility();

  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState(false);

  return (
    <div className={styles.group}>
      <div className={styles.row}>
        {/* ⚙ Открыть настройки */}
        <CustomButton
          variant='accessButton'
          onClick={() => setIsAccessibilityOpen(true)}
        >
          <IconSettings />
        </CustomButton>

        <Modal
          isOpen={isAccessibilityOpen}
          onClose={() => setIsAccessibilityOpen(false)}
        >
          <AccesModal />
        </Modal>

        {/* Включить / обычная версия */}
        <CustomButton
          type='button'
          aria-label='Настройки доступности'
          variant='accessButton'
          onClick={() => {
            if (isAccessible) {
              resetAccessibility();
            } else {
              toggleAccessible();
            }
            onClose();
          }}
        >
          {isAccessible ? 'Обычная версия сайта' : 'Включить режим'}
        </CustomButton>

        {/* Закрыть панель */}
        <CustomButton variant='accessButton' onClick={onClose}>
          —
        </CustomButton>
      </div>
    </div>
  );
};
