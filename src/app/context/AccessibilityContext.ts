import { createContext } from 'react';
import type { AccessibilityState } from './types';

export const AccessibilityContext = createContext<AccessibilityState | null>(
  null,
);
