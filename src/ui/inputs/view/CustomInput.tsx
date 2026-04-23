import styles from './CustomInput.module.scss';
import classNames from 'classnames';
import type { FC, ChangeEvent } from 'react';
import type { InputProps } from '../types/types';

export const CustomInput: FC<InputProps> = ({
  inputMode,
  label,
  variant = 'default',
  disabled = false,
  value,
  placeholder,
  icon,
  rightText,
  onChange,
  className,
}) => {
  const wrapperClasses = classNames(styles.wrapper, styles[variant], {
    [styles.disabled]: disabled,
  });

  const inputClasses = classNames(styles.input, className);

  return (
    <div className={wrapperClasses}>
      {label && <label className={styles.label}>{label}</label>}

      <div className={styles.inputBox}>
        <input
          className={inputClasses}
          type='text'
          disabled={disabled}
          value={value}
          placeholder={placeholder}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onChange?.(e)}
          required
          inputMode={inputMode}
        />
        {rightText && <span className={styles.rightText}>{rightText}</span>}
        {icon && <span className={styles.icon}>{icon}</span>}
      </div>
    </div>
  );
};
