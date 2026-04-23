import styles from './CustomButton.module.scss';
import classNames from 'classnames';
import type { FC } from 'react';
import type {
  ButtonProps,
  ButtonAsAnchorProps,
  ButtonAsButtonProps,
} from '../types/types';

export const CustomButton: FC<ButtonProps> = (props) => {
  if (props.as === 'a') {
    const {
      variant = 'submitBlue',
      className,
      children,
      ...anchorProps
    } = props as ButtonAsAnchorProps;

    return (
      <a className={classNames(styles[variant], className)} {...anchorProps}>
        {children}
      </a>
    );
  }

  const {
    variant = 'submitBlue',
    className,
    children,
    ...buttonProps
  } = props as ButtonAsButtonProps;

  return (
    <button className={classNames(styles[variant], className)} {...buttonProps}>
      {children}
    </button>
  );
};
