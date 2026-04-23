import styles from './Typogaphy.module.scss';
import classNames from 'classnames';
import type { FC, JSX } from 'react';
import type { TVariant, TypographyProps } from '../types/types';

export const Typography: FC<TypographyProps> = ({
  variant = 'text',
  className,
  weight,
  children,
  color,
}) => {
  const Tags: Record<TVariant, keyof JSX.IntrinsicElements> = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    title: 'h4',
    title2: 'h5',
    title3: 'h5',
    subTitle: 'h6',
    subTitle2: 'h6',
    text: 'p',
    mainText: 'p',
    bodySmallText: 'p',
    smallText: 'p',
    smallText2: 'p',
  };

  const classNameGenerated = classNames(
    styles[variant],
    weight && styles[`weight${weight}`],
    color && styles[color],
    className,
  );

  const TagName = Tags[variant];
  return <TagName className={classNameGenerated}>{children}</TagName>;
};
