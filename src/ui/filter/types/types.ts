export type Option<T extends string> = {
  value: T;
  label: string;
};

export type FilterProps<T extends string> = {
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
};
