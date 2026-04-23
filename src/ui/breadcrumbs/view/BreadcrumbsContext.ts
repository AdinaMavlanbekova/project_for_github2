import { createContext, useContext } from 'react';
import type { BreadcrumbsContextValue } from '@/ui/breadcrumbs/types/types';

export const BreadcrumbsContext = createContext<BreadcrumbsContextValue | null>(
  null,
);

export const useBreadcrumbs = (): BreadcrumbsContextValue => {
  const ctx = useContext(BreadcrumbsContext);
  if (!ctx) {
    throw new Error('useBreadcrumbs must be used within BreadcrumbsContext');
  }
  return ctx;
};
