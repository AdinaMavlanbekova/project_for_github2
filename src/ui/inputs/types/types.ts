import type { ReactNode, InputHTMLAttributes } from 'react';
export interface InputProps {
  label?: React.ReactNode;
  variant?: 'default' | 'error';
  disabled?: boolean;
  value?: string;
  placeholder?: string;
  children?: Element;
  icon?: ReactNode;
  rightText?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  className?: string;
  inputMode?: InputHTMLAttributes<HTMLInputElement>['inputMode'];
}
