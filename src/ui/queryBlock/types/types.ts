import { type ReactNode } from 'react';

export type QueryBlockProps = {
  isLoading?: boolean;
  error?: unknown;
  children: ReactNode;

  hideError?: boolean;

  errorText?: string;

  minHeight?: number;
};
