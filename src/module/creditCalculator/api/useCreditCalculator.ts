import { requester } from '@/utils/requester/requester';
import { useQuery } from '@tanstack/react-query';
import type {
  RepaymentType,
  CreditSettingsResponse,
  CalcParams,
  CreditCalculatorPayload,
  CreditShortResponse,
  ScheduleParams,
  CreditScheduleResponse,
} from '../type/types';

const mapRepaymentType = (type: RepaymentType): RepaymentType => {
  return type === 'annuity' ? 'annuity' : 'differential';
};

export const useCreditSettings = () => {
  return useQuery({
    queryKey: ['credit-settings'],
    queryFn: async () => {
      const { data } = await requester.get<CreditSettingsResponse>(
        '/api/v1/credits/settings/',
      );
      return data;
    },
  });
};

export const useCreditShort = (params: CalcParams, enabled = true) => {
  return useQuery({
    queryKey: [
      'credit-short',
      params.amount,
      params.months,
      params.product_id,
      params.rate,
      params.pledge_type,
    ],
    queryFn: async () => {
      const body: CreditCalculatorPayload = {
        amount: String(params.amount),
        months: params.months,
        repayment_type: 'annuity',
        product_id: params.product_id,
        rate: String(params.rate),
        pledge_type: params.pledge_type,
      };
      const { data } = await requester.post<CreditShortResponse>(
        '/api/v1/credits/calculator/short/',
        body,
      );
      return data;
    },
    enabled,
    staleTime: 0,
  });
};

export const useCreditSchedule = (params: ScheduleParams, enabled = true) => {
  return useQuery({
    queryKey: [
      'credit-schedule',
      params.amount,
      params.months,
      params.product_id,
      params.rate,
      params.pledge_type,
      params.repayment_type,
    ],
    queryFn: async () => {
      const body: CreditCalculatorPayload = {
        amount: String(params.amount),
        months: params.months,
        repayment_type: mapRepaymentType(params.repayment_type),
        product_id: params.product_id,
        rate: String(params.rate),
        pledge_type: params.pledge_type,
      };
      const { data } = await requester.post<CreditScheduleResponse>(
        '/api/v1/credits/calculator/schedule/',
        body,
      );
      return data;
    },
    enabled,
  });
};
