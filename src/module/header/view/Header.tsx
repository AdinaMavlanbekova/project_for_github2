import styles from './Header.module.scss';
import { type FC, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { HeaderProps, Lang, NavItem } from '../types/types';
import { Icon$header, IconEye, IconLocaleBlack } from '@/assets/icons';
import { MultiContainer, Typography } from '@/ui';
import { HeaderLink } from '@/utils/constants/constants';
import { Logo, LogoMobile } from '@/assets/images';
import { Language } from '../components/language/Language';

const ACCESS_TEXT: Record<Lang, string> = {
  en: 'Accessibility mode enabled',
  ky: 'Кёрюсу начар адамдар учюн режим иштетилди',
  ru: 'Режим для слабовидящих включён',
};

export const Header: FC<HeaderProps> = ({ onOpenPanel }) => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const activeLang = (i18n.resolvedLanguage?.split('-')[0] ?? 'ru') as Lang;

  useEffect(() => {
    window.speechSynthesis?.getVoices();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMenuOpen]);

  const speak = (text: string, lang: Lang) => {
    const synth = window.speechSynthesis;
    if (!synth) return;

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'en' ? 'en-US' : 'ru-RU';

    const voices = synth.getVoices();
    utter.voice =
      voices.find((v) =>
        lang === 'en'
          ? v.lang.toLowerCase().startsWith('en')
          : v.lang.toLowerCase().startsWith('ru'),
      ) ?? voices[0];

    synth.cancel();
    synth.speak(utter);
  };

  return (
    <div className={styles.headerColor}>
      <MultiContainer className={styles.headerWrapper}>
        <div className={styles.logo} onClick={() => navigate('/')}>
          <img src={Logo} alt='logo' className={styles.desktopLogo} />
          <img src={LogoMobile} alt='logo' className={styles.mobileLogo} />
        </div>

        <div className={styles.linksWrapper}>
          {HeaderLink.map(({ path, label }: NavItem) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => (isActive ? styles.activeLink : '')}
            >
              <Typography variant='bodySmallText' weight='500'>
                {t(label)}
              </Typography>
            </NavLink>
          ))}
        </div>

        <div className={styles.icons}>
          <div className={styles.langDesktop}>
            <Language />
          </div>

          <Link to='/#exchange' className={styles.icon}>
            <Icon$header />
          </Link>

          <Link to='/contacts' className={styles.icon}>
            <IconLocaleBlack />
          </Link>

          <div
            className={styles.icon}
            title={
              activeLang === 'en'
                ? 'Accessibility mode'
                : activeLang === 'ky'
                  ? 'Кёрюсу начар адамдар учюн режим'
                  : 'Режим для слабовидящих'
            }
            onClick={() => {
              onOpenPanel?.();
              requestAnimationFrame(() =>
                speak(ACCESS_TEXT[activeLang], activeLang),
              );
            }}
          >
            <IconEye />
          </div>

          <button
            type='button'
            className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ''}`}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((p) => !p)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </MultiContainer>

      <div
        className={`${styles.burgerOverlay} ${isMenuOpen ? styles.open : ''}`}
        role='dialog'
        aria-modal='true'
        onClick={() => setIsMenuOpen(false)}
      >
        <div
          className={styles.burgerPanel}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.burgerHeader}>
            <div className={styles.burgerIcons}>
              <Language />
              <Link to='/contacts' className={styles.icon}>
                <IconLocaleBlack />
              </Link>
              <div
                className={styles.icon}
                title={
                  activeLang === 'en'
                    ? 'Accessibility mode'
                    : activeLang === 'ky'
                      ? 'Кёрюсу начар адамдар учюн режим'
                      : 'Режим для слабовидящих'
                }
                onClick={() => {
                  onOpenPanel?.();
                  requestAnimationFrame(() =>
                    speak(ACCESS_TEXT[activeLang], activeLang),
                  );
                }}
              >
                <IconEye />
              </div>
              <Link to='/contacts' className={styles.icon}>
                <IconLocaleBlack />
              </Link>
            </div>

            <button
              type='button'
              className={styles.burgerClose}
              onClick={() => setIsMenuOpen(false)}
              aria-label='Close menu'
            >
              ✕
            </button>
          </div>

          <nav className={styles.burgerNav}>
            {HeaderLink.map(({ path, label }: NavItem) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setIsMenuOpen(false)}
              >
                <Typography variant='bodySmallText' weight='500' color='white'>
                  {t(label)}
                </Typography>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};
