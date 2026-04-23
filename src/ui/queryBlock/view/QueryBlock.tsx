import { type FC } from 'react';
import type { QueryBlockProps } from '../types/types';
import { Loader, Typography } from '@/ui';
import { useTranslation } from 'react-i18next';

export const QueryBlock: FC<QueryBlockProps> = ({
  isLoading,
  error,
  children,
  hideError = false,
  errorText,
  minHeight = 200,
}) => {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div style={{ minHeight }}>
        <Loader />
      </div>
    );
  }

  if (error && !hideError) {
    return (
      <div
        style={{
          minHeight,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant='smallText' weight='400' color='red'>
          {errorText ?? t('error.errorMsg')}
        </Typography>
      </div>
    );
  }

  return <>{children}</>;
};
