import styles from './Modal.module.scss';
import { type FC, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { IModalProps } from '../types/types';
import { useOutsideClick } from '@/utils/hooks/useOutsideClick';
import { IconX } from '@/assets/icons';

export const Modal: FC<IModalProps> = ({ isOpen, onClose, children }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const modalRoot = document.getElementById('modal-root');

  const [shouldRender, setShouldRender] = useState(isOpen);
  const [animationState, setAnimationState] = useState<'entering' | 'exiting'>(
    'entering',
  );

  useOutsideClick(modalRef, onClose, isOpen);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setAnimationState('entering');
      document.body.style.overflow = 'hidden';
      document.body.classList.add('no-scroll');
    } else if (shouldRender) {
      setAnimationState('exiting');
      document.body.style.overflow = '';
      document.body.classList.remove('no-scroll');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, shouldRender]);

  const handleAnimationEnd = () => {
    if (!isOpen && shouldRender && animationState === 'exiting') {
      setShouldRender(false);
    }
  };

  if (!shouldRender || !modalRoot) return null;

  const overlayClass = [
    styles.overlay,
    isOpen ? styles.open : styles.closing,
  ].join(' ');

  return createPortal(
    <div className={overlayClass}>
      <div
        className={`${styles.modal} ${styles[animationState]}`}
        ref={modalRef}
        onAnimationEnd={handleAnimationEnd}
      >
        <button className={styles.close} onClick={onClose}>
          <div className={styles.closeBorder}>
            <IconX />
          </div>
        </button>
        {children}
      </div>
    </div>,
    modalRoot,
  );
};
