import type { ApiError } from '../types';

export const hasStatus = (status: number, ...errors: (ApiError | null)[]) =>
  errors.some((e) => e?.status === status);
