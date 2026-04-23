import type {
  CreditScheduleResponse,
  RepaymentType,
} from '@/module/creditCalculator/type/types';

export type Props = {
  open: boolean;
  onClose: () => void;
  amount: number;
  term: number;
  pledgeType: 'guaranteed' | 'movable' | 'immovable';
  productId: number;
  rate: number;
};

export type PropsTabl = {
  data: CreditScheduleResponse | undefined;
  isLoading?: boolean;
  error?: unknown;
  repaymentType: RepaymentType;
};
