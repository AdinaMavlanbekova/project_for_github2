import styles from './ModalOpen.module.scss';
import { Tabl } from '../components/Tabl';
import { useState } from 'react';
import { Typography } from '@/ui';
import { Filter } from '@/ui/filter/view/Filter';
import { IconX } from '@/assets/icons';
import { useCreditSchedule } from '../../creditCalculator/api/useCreditCalculator';
import type { Props } from '../type/types';

export const ModalOpen = ({
  open,
  onClose,
  amount,
  term,
  pledgeType,
  productId,
  rate,
}: Props) => {
  const [filterType, setFilterType] = useState<'annuity' | 'differential'>(
    'annuity',
  );

  const isScheduleEnabled =
    open && amount > 0 && term > 0 && rate > 0 && productId > 0;

  const { data, isLoading, error } = useCreditSchedule(
    {
      amount,
      months: term,
      repayment_type: filterType,
      product_id: productId,
      rate,
      pledge_type: pledgeType,
    },
    isScheduleEnabled,
  );

  if (!open) return null;

  const tabs = [
    {
      type: 'annuity',
      label: 'Аннуитетные',
      note: 'Равные ежемесячные платежи',
      redText:
        'Расчет является предварительным и не может считаться публичной офертой',
    },
    {
      type: 'differential',
      label: 'Дифференцированные',
      note: 'Убывающие ежемесячные платежи',
      redText:
        'Расчет является предварительным и не может считаться публичной офертой',
    },
  ];

  const current = tabs.find((t) => t.type === filterType);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.about}>
          <Typography className={styles.title} variant='text' weight='600'>
            График платежей
          </Typography>
          <button className={styles.btn} onClick={onClose}>
            <IconX />
          </button>
        </div>
        <div className={styles.filterWrapper}>
          <Filter
            value={filterType}
            onChange={(val) => setFilterType(val)}
            options={[
              { value: 'annuity', label: 'Аннуитетные' },
              { value: 'differential', label: 'Дифференцированные' },
            ]}
          />
        </div>

        {current && (
          <div className={styles.note}>
            <Typography variant='bodySmallText' weight='400'>
              {current.note}
            </Typography>
            <Typography
              variant='bodySmallText'
              weight='400'
              className={styles.red}
            >
              {current.redText}
            </Typography>
          </div>
        )}

        <Tabl
          data={data}
          isLoading={isLoading}
          error={error}
          repaymentType={filterType}
        />
      </div>
    </div>
  );
};
