import type {
  ReactNode,
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
} from 'react';

export type ButtonVariant =
  | 'langChange'
  | 'submitBlue'
  | 'creditsWhite'
  | 'greenBorder'
  | 'whatsApp'
  | 'contactsBlue'
  | 'calcBlue'
  | 'newsBlue'
  | 'activeNews'
  | 'notActiveNews'
  | 'calcGreen'
  | 'eyeLetter'
  | 'vacancyGreen'
  | 'vacMail'
  | 'whiteDownload'
  | 'greenDownloadBtn'
  | 'loanApp'
  | 'accessButton';

type BaseProps = {
  variant?: ButtonVariant;
  className?: string;
  children?: ReactNode;
};

export type ButtonAsButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

export type ButtonAsAnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: 'a';
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;
