import {
  hasKgLetters,
  normalizeKyrgyzForRuTTS,
} from '@/utils/helpers/normalizeKyrgyzForRuTTS';
import { useEffect, useState, type FC, useRef } from 'react';
import { CustomButton } from '@/ui';
import styles from './Speech.module.scss';

export const SpeechSection: FC = () => {
  const [isHoverReadEnabled, setIsHoverReadEnabled] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const lastSpokenElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (!isHoverReadEnabled) {
      window.speechSynthesis.cancel();
      lastSpokenElementRef.current = null;
      return;
    }

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (lastSpokenElementRef.current === target) return;
      lastSpokenElementRef.current = target;

      const rawText = target.innerText?.trim();
      if (!rawText) return;

      const text = hasKgLetters(rawText)
        ? normalizeKyrgyzForRuTTS(rawText)
        : rawText;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ru-RU';

      const synth = window.speechSynthesis;
      const voices = synth.getVoices();
      const ruVoice =
        voices.find((v) => v.lang?.toLocaleLowerCase().startsWith('ru')) ||
        voices[0];
      if (ruVoice) utterance.voice = ruVoice;
      synth.cancel();
      synth.speak(utterance);
    };

    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      window.speechSynthesis.cancel();
      lastSpokenElementRef.current = null;
    };
  }, [isHoverReadEnabled]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.getVoices();
  }, []);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    lastSpokenElementRef.current = null;
    setIsHoverReadEnabled(false);
  };

  return (
    <div className={styles.group}>
      Синтез речи
      <div className={styles.row}>
        <CustomButton
          variant='accessButton'
          className={isHoverReadEnabled ? styles.active : ''}
          onClick={() => setIsHoverReadEnabled((prev) => !prev)}
        >
          🔊
        </CustomButton>

        <CustomButton
          variant='accessButton'
          className={!isHoverReadEnabled ? styles.active : ''}
          onClick={stopSpeech}
        >
          🔈
        </CustomButton>
      </div>
      {audioUrl && (
        <audio autoPlay src={audioUrl} onEnded={() => setAudioUrl(null)} />
      )}
    </div>
  );
};
