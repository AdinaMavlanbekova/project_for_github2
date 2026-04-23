import type { ReactNode, HTMLAttributes } from 'react';

export interface IMultiContainerProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}
