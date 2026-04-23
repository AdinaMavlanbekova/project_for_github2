import styles from './MultiContainer.module.scss';
import { type IMultiContainerProps } from '../types/types';
import { type FC } from 'react';

export const MultiContainer: FC<IMultiContainerProps> = ({
  children,
  className = '',
  ...rest
}) => {
  return (
    <div className={`${styles.container} ${className}`} {...rest}>
      {children}
    </div>
  );
};
