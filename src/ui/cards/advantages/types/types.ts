export interface AdvantagesTypes {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
}
export interface AdvatagesCardProps extends AdvantagesTypes {
  light?: boolean;
}
export interface AdvantagesItem {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

export interface AdvatagesCardProps {
  array: AdvantagesItem[];
  light?: boolean;
}
