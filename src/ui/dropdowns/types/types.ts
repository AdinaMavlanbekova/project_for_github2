export type Option = { value: string; label: string; disabled?: boolean };

export type Props = {
  label?: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  style?: React.CSSProperties;
  required?: boolean;
};
