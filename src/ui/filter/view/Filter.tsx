import styles from './Filter.module.scss';
import type { FilterProps } from '../types/types';
import { CustomButton, Typography } from '@/ui';

export const Filter = <T extends string>({
  value,
  options,
  onChange,
}: FilterProps<T>) => {
  return (
    <div className={styles.filters}>
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <CustomButton
            key={option.value}
            variant={isActive ? 'activeNews' : 'notActiveNews'}
            onClick={() => onChange(option.value)}
          >
            <Typography
              variant='bodySmallText'
              weight='500'
              color={isActive ? 'white' : 'grey2'}
            >
              {option.label}
            </Typography>
          </CustomButton>
        );
      })}
    </div>
  );
};
