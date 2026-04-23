import styles from './RightSide.module.scss';
import { type FC, useMemo } from 'react';
import type { FormSideProps, FormState } from '../../types';
import { CustomInput, Dropdown, Typography } from '@/ui';
import { normalizePhone, formatKgPhone } from '@/utils/helpers/normalizePhone';
import { useContacts } from '@/module/contacts/api/useContacts';
import { useCredits } from '@/module/credits/api/useCredits';
import {
  branchLabel,
  branchLoadingPlaceholder,
  branchPlaceholder,
  creditGoalLabel,
  creditGoalPlaceholder,
  phoneLabel,
  phonePlaceholder,
} from '@/utils/constants/constants';

export const RightSide: FC<FormSideProps> = ({
  form,
  setForm,
  errors,
  setErrors,
}) => {
  const { data: offices = [], isLoading, error } = useContacts();
  const { data: credits = [] } = useCredits();

  const handleSelect =
    (field: keyof FormState) =>
    (value: string): void => {
      setForm((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const creditGoalOptions = useMemo(() => {
    return (credits ?? []).map((credit) => ({
      value: credit.title,
      label: credit.title,
    }));
  }, [credits]);

  const branchOptions = useMemo(() => {
    return (offices ?? []).map((office) => ({
      value: String(office.id),
      label: `${office.name}: ${office.address}`,
    }));
  }, [offices]);

  return (
    <div className={styles.rightSide}>
      <div className={styles.field}>
        <CustomInput
          className={errors.phone ? styles.error : ''}
          label={
            <Typography variant='mainText' weight='600' color='black'>
              {phoneLabel}
            </Typography>
          }
          value={formatKgPhone(form.phone)}
          placeholder={phonePlaceholder}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setForm((prev) => ({
              ...prev,
              phone: normalizePhone(e.target.value),
            }));
            setErrors((prev) => ({ ...prev, phone: undefined }));
          }}
          inputMode='numeric'
          required
        />
        {errors.phone && (
          <Typography
            variant='smallText'
            weight='400'
            color='error'
            className={styles.errorText}
          >
            {errors.phone}
          </Typography>
        )}
      </div>

      <div className={styles.field}>
        <Dropdown
          label={
            <Typography variant='mainText' weight='600' color='black'>
              {creditGoalLabel}
            </Typography>
          }
          placeholder={creditGoalPlaceholder}
          value={form.creditGoal}
          options={creditGoalOptions}
          onChange={handleSelect('creditGoal')}
          style={{ backgroundColor: '#fff' }}
          required
        />
        {errors.creditGoal && (
          <Typography
            variant='smallText'
            weight='400'
            color='error'
            className={styles.errorText}
          >
            {errors.creditGoal}
          </Typography>
        )}
      </div>

      <div className={styles.field}>
        <Dropdown
          label={
            <Typography variant='mainText' weight='600' color='black'>
              {branchLabel}
            </Typography>
          }
          placeholder={isLoading ? branchLoadingPlaceholder : branchPlaceholder}
          value={form.branchId}
          options={branchOptions}
          onChange={handleSelect('branchId')}
          style={{ backgroundColor: '#fff' }}
          required
          disabled={isLoading || !!error || branchOptions.length === 0}
        />
        {errors.branchId && (
          <Typography
            variant='smallText'
            weight='400'
            color='error'
            className={styles.errorText}
          >
            {errors.branchId}
          </Typography>
        )}
      </div>
    </div>
  );
};
