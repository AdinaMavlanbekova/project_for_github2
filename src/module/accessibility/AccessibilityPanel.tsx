import styles from './AccessibilityPanel.module.scss';
import { type FC, useRef } from 'react';
import type { EyePanelProps } from './types';
import { ColorsSection } from './components/colors/Colors';
import { SpeechSection } from './components/speech/Speech';
import { FontSizeSection } from './components/fontSize/FontSize';
import { PanelActions } from './components/panelActions/PanelActions';

export const EyePanel: FC<EyePanelProps> = ({ onClose }) => {
  const panelRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className={styles.panel} ref={panelRef}>
      <FontSizeSection />
      <ColorsSection />
      <SpeechSection />
      <PanelActions onClose={onClose} />
    </div>
  );
};
