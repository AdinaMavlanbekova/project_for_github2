import styles from './Dropdown.module.scss';
import { type FC, useState } from 'react';
import type { Props } from '../types/types';
import { IconDropdown } from '@/assets/icons';
import { Typography } from '@/ui/typography/view/Typography';

export const Dropdown: FC<Props> = ({
  label,
  value,
  onChange,
  options,
  placeholder,
  error,
  style,
  required,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
  };

  return (
    <div className={styles.wrapper}>
      {label && <div className={styles.label}>{label}</div>}

      <div
        className={`${styles.head} ${error ? styles.error : ''}`}
        style={style}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Typography
          variant='bodySmallText'
          weight='400'
          color='greyTitle'
          className={styles.placeholder}
        >
          {options.find((o) => o.value === value)?.label || placeholder}
        </Typography>

        <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}>
          <IconDropdown />
        </span>
      </div>

      {isOpen && (
        <div className={styles.dropdown}>
          {options.map((o) => (
            <label key={o.value} className={styles.option}>
              <input
                type='radio'
                name='dropdown-option'
                checked={value === o.value}
                onChange={() => handleSelect(o.value)}
                required={required}
              />
              <span className={styles.circle} />
              <span className={styles.text}>{o.label}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};
