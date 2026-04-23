import styles from './LeftSide.module.scss';
import { type FC, type ChangeEvent } from 'react';
import type { FormSideProps } from '../../types';
import { CustomInput, Typography } from '@/ui';
import { formatWithSpaces, onlyDigits } from '@/utils/helpers/normalizePhone';
import {
  creditGoalPlaceholder,
  creditSumHint,
  creditSumLabel,
  currencySom,
  firstNameLabel,
  firstNamePlaceholder,
  lastNameLabel,
  lastNamePlaceholder,
  middleNameLabel,
  middleNamePlaceholder,
} from '@/utils/constants/constants';

export const LeftSide: FC<FormSideProps> = ({
  form,
  setForm,
  errors,
  setErrors,
}) => {
  const handleNameChange =
    (field: 'lastName' | 'firstName' | 'middleName') =>
    (e: ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.replace(/\d/g, '');

      setForm((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  return (
    <div className={styles.leftWrapper}>
      <div className={styles.field}>
        <CustomInput
          className={errors.lastName ? styles.error : ''}
          label={
            <Typography variant='mainText' weight='600' color='black'>
              {lastNameLabel}
            </Typography>
          }
          placeholder={lastNamePlaceholder}
          value={form.lastName}
          onChange={handleNameChange('lastName')}
          required
        />
        {errors.lastName && (
          <Typography
            variant='smallText'
            weight='400'
            color='error'
            className={styles.errorText}
          >
            {errors.lastName}
          </Typography>
        )}
      </div>

      <div className={styles.field}>
        <CustomInput
          className={errors.firstName ? styles.error : ''}
          label={
            <Typography variant='mainText' weight='600' color='black'>
              {firstNameLabel}
            </Typography>
          }
          placeholder={firstNamePlaceholder}
          value={form.firstName}
          onChange={handleNameChange('firstName')}
          required
        />
        {errors.firstName && (
          <Typography
            variant='smallText'
            weight='400'
            color='error'
            className={styles.errorText}
          >
            {errors.firstName}
          </Typography>
        )}
      </div>

      <div className={styles.field}>
        <CustomInput
          className={errors.middleName ? styles.error : ''}
          label={
            <Typography variant='mainText' weight='600' color='black'>
              {middleNameLabel}
            </Typography>
          }
          placeholder={middleNamePlaceholder}
          value={form.middleName}
          onChange={handleNameChange('middleName')}
          required
        />
        {errors.middleName && (
          <Typography
            variant='smallText'
            weight='400'
            color='error'
            className={styles.errorText}
          >
            {errors.middleName}
          </Typography>
        )}
      </div>

      <div className={styles.field}>
        <CustomInput
          className={errors.creditSum ? styles.error : ''}
          label={
            <Typography variant='mainText' weight='600' color='black'>
              {creditSumLabel}
            </Typography>
          }
          placeholder={creditGoalPlaceholder}
          value={formatWithSpaces(form.creditSum)}
          rightText='сом'
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            const raw = onlyDigits(e.target.value);
            setForm((prev) => ({ ...prev, creditSum: raw }));
            setErrors((prev) => ({ ...prev, creditSum: undefined }));
          }}
          inputMode='numeric'
          required
        />
        <Typography
          className={styles.sum}
          variant='smallText'
          weight='400'
          color='greyTitle'
        >
          {creditSumHint}
          {currencySom}
        </Typography>
        {errors.creditSum && (
          <Typography
            variant='smallText'
            weight='400'
            color='error'
            className={styles.errorText}
          >
            {errors.creditSum}
          </Typography>
        )}
      </div>
    </div>
  );
};
