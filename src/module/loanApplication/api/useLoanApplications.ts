import { useMutation } from '@tanstack/react-query';
import { http } from '@/utils/requester/requester';
import { ApiError } from '@/utils/types';
import type { LoanApplicationPayload } from '../types';

export const useLoanApplicationMutation = () => {
  return useMutation<void, ApiError, LoanApplicationPayload>({
    mutationFn: async (payload) => {
      await http.post('/api/v1/loan_applications/create/', payload);
    },
  });
};

export const getLoanApplicationErrorMessage = (err: unknown): string => {
  if (err instanceof ApiError) return err.message;
  return 'Не удалось отправить заявку';
};
