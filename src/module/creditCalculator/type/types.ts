import type { Dispatch, SetStateAction } from 'react';

export type CreditType = string;
export type PledgeType = 'guaranteed' | 'movable' | 'immovable';
export type RepaymentType = 'annuity' | 'differential';

export type CreditProduct = {
  id?: number;
  age: string;
  komission: string;
  grafikPog: string;
};

export type CreditCalculatorProps = {
  products: CreditProduct[];
};

export type TCreditCalculatorState = {
  creditType: string;
  setCreditType: (v: string) => void;

  pledgeType: PledgeType;
  setPledgeType: Dispatch<SetStateAction<PledgeType>>;

  amount: number;
  setAmount: (v: number) => void;

  inputValue: string;
  setInputValue: (v: string) => void;

  term: number;
  setTerm: (v: number) => void;

  termInput: string;
  setTermInput: (v: string) => void;
};

export type CalcFormProps = {
  products: CreditProduct[];
  currentProduct: CreditProduct;
  state: TCreditCalculatorState;
  minAmount: number;
  maxAmount: number;
  allowedTerms: number[];
};

export type CreditSummaryProps = {
  currentProduct: CreditCalculatorProps['products'][number];
  amount: number;
  term: number;
  monthly: number;
  pledgeType: PledgeType;
  nominalRate: number;
  effectiveRate: number;
  fmt: (n: number) => string;
  onApply: () => void;
};

export type SummaryRow = {
  label: string;
  value: React.ReactNode;
  valueWeight?: '400' | '500' | '600' | '700';
  valueColor?: 'black' | 'greyTitle';
};

export type CreditCalculatorPayload = {
  amount: string;
  months: number;
  repayment_type: RepaymentType;
  product_id: number;
  rate: string;
  pledge_type: PledgeType;
};

export type CreditSettingsResponse = {
  min_amount: string;
  max_amount: string;
  default_nominal_rate: string;
  default_effective_rate: string;
  allowed_terms: number[];
};

export type CreditShortResponse = {
  monthly_payment?: string;
  total_amount?: string;
  overpayment?: string;
  nominal_rate?: string;
  effective_rate?: string;
  [key: string]: string | undefined;
};

export type CreditScheduleRow = {
  m: string | number;
  date: string;
  payment: number;
  principal: number;
  interest: number;
  rem: number;
};

export type CreditScheduleResponse = {
  type: RepaymentType;
  first_month_payment: number;
  average_payment: number;
  total_payment: number;
  total_interest: number;
  schedule: CreditScheduleRow[];
};

export type CalcParams = {
  amount: number;
  months: number;
  product_id: number;
  rate: number | string;
  pledge_type: PledgeType;
};

export type ScheduleParams = CalcParams & {
  repayment_type: RepaymentType;
};
