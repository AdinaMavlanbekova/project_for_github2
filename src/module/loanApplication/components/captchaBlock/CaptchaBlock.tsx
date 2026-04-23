import styles from './CaptchaBlock.module.scss';
import { type FC, useEffect, useRef, useState } from 'react';
import { Typography } from '@/ui';
import type { CaptchaBlockProps } from '../../types';
import {
  RECAPTCHA_SCRIPT_ID,
  RECAPTCHA_SCRIPT_SRC,
  RECAPTCHA_SITE_KEY,
} from '@/utils/constants/constants';

declare global {
  interface Window {
    grecaptcha?: {
      render: (
        container: HTMLElement,
        parameters: {
          sitekey: string;
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
          theme?: 'light' | 'dark';
          hl?: string;
        },
      ) => number;
      reset: (widgetId?: number) => void;
      getResponse: (widgetId?: number) => string;
    };
    onRecaptchaLoad?: () => void;
  }
}

export const CaptchaBlock: FC<CaptchaBlockProps> = ({
  verified,
  checkboxError,
  onCaptchaChange,
}) => {
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<number | null>(null);

  const robotClass = checkboxError && !verified ? styles.checkboxError : '';

  useEffect(() => {
    const existingScript = document.getElementById(
      RECAPTCHA_SCRIPT_ID,
    ) as HTMLScriptElement | null;

    if (existingScript) {
      if (window.grecaptcha) {
        setIsScriptLoaded(true);
      } else {
        window.onRecaptchaLoad = () => setIsScriptLoaded(true);
      }
      return;
    }

    window.onRecaptchaLoad = () => setIsScriptLoaded(true);

    const script = document.createElement('script');
    script.id = RECAPTCHA_SCRIPT_ID;
    script.src = RECAPTCHA_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      window.onRecaptchaLoad = undefined;
    };
  }, []);

  useEffect(() => {
    if (!isScriptLoaded || !widgetRef.current || !window.grecaptcha) return;
    if (widgetIdRef.current !== null) return;

    const siteKey = RECAPTCHA_SITE_KEY;

    if (!siteKey) {
      console.error('VITE_RECAPTCHA_SITE_KEY is not defined');
      return;
    }

    widgetIdRef.current = window.grecaptcha.render(widgetRef.current, {
      sitekey: siteKey,
      theme: 'light',
      hl: 'ru',
      callback: (token: string) => {
        onCaptchaChange(token);
      },
      'expired-callback': () => {
        onCaptchaChange(null);

        if (widgetIdRef.current !== null && window.grecaptcha) {
          window.grecaptcha.reset(widgetIdRef.current);
        }
      },
      'error-callback': () => {
        onCaptchaChange(null);
      },
    });
  }, [isScriptLoaded, onCaptchaChange]);

  return (
    <div className={`${styles.captchaWrapper} ${robotClass}`}>
      <div ref={widgetRef} />
      {checkboxError && !verified && (
        <Typography variant='smallText' weight='400' color='error'>
          Подтвердите, что вы не робот
        </Typography>
      )}
    </div>
  );
};
