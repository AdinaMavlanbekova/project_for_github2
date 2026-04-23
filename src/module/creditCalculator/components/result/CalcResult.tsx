import styles from './CalcResult.module.scss';
import { type FC, useMemo, useState } from 'react';
import type { CreditSummaryProps, SummaryRow } from '../../type/types';
import { Typography } from '@/ui/typography/view/Typography';
import { CustomButton } from '@/ui/buttons/view/CustomButton';
import { ModalOpen } from '@/module/modal/view/ModalOpen';
import { useTranslation } from 'react-i18next';
import { pledgeMap } from '@/utils/constants/constants';

const RowItem: FC<SummaryRow> = ({
  label,
  value,
  valueWeight = '700',
  valueColor = 'greyTitle',
}) => (
  <div className={styles.row}>
    <Typography
      variant='bodySmallText'
      weight='400'
      color='greyTitle'
      className={styles.label}
    >
      {label}
    </Typography>
    <Typography variant='bodySmallText' weight={valueWeight} color={valueColor}>
      {value}
    </Typography>
  </div>
);

export const CalculatorResult: FC<CreditSummaryProps> = ({
  currentProduct,
  amount,
  term,
  monthly,
  pledgeType,
  nominalRate,
  effectiveRate,
  fmt,
  onApply,
}) => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pledgeLabel = pledgeMap[pledgeType] ?? '';

  const topRows = useMemo<SummaryRow[]>(
    () => [
      {
        label: 'Сумма кредита:',
        value: `${fmt(amount)} сом`,
        valueColor: 'black',
      },
      {
        label: 'Номинальная ставка:',
        value: `${nominalRate}%`,
        valueColor: 'black',
      },
      {
        label: 'Годовая эффективная процентная ставка:',
        value: `${effectiveRate}%`,
        valueColor: 'black',
      },
      {
        label: 'Ежемесячный платёж:',
        value: `${fmt(monthly)} сом`,
        valueColor: 'black',
      },
    ],
    [amount, monthly, nominalRate, effectiveRate, fmt],
  );

  const midRows = useMemo<SummaryRow[]>(
    () => [
      { label: t('home.calcSum') + ':', value: `${fmt(amount)} сом` },
      { label: t('home.calcMonth') + ':', value: `${term} мес` },
      { label: t('home.calcAge') + ':', value: currentProduct.age },
      {
        label: t('home.calcInterestRate') + ':',
        value: `${nominalRate}%`,
      },
      {
        label: t('home.calcCommission') + ':',
        value: `${currentProduct.komission} сом`,
      },
      { label: t('home.calcDeposit') + ':', value: pledgeLabel },
      {
        label: t('home.calcRepaymentSchedule') + ':',
        value: currentProduct.grafikPog,
      },
    ],
    [amount, term, currentProduct, nominalRate, fmt, pledgeLabel, t],
  );

  return (
    <div className={styles.resultWrapper}>
      <Typography variant='subTitle' weight='600' color='black'>
        {t('home.calcResults')}
      </Typography>

      <div className={styles.topBlock}>
        <div className={styles.list}>
          {topRows.map((r) => (
            <RowItem key={r.label} {...r} />
          ))}
        </div>
      </div>

      <div className={styles.midBlock}>
        <Typography variant='bodySmallText' weight='600' color='black'>
          {t('home.calcTerms')}
        </Typography>

        <dl className={styles.list}>
          {midRows.map((r) => (
            <RowItem key={r.label} {...r} />
          ))}
        </dl>

        <Typography variant='bodySmallText' weight='700' color='greyTitle'>
          {t('home.calcFrom')} {effectiveRate}% {t('home.calcAnnum')}
        </Typography>
      </div>

      <div className={styles.buttons}>
        <CustomButton variant='calcBlue' onClick={onApply}>
          <Typography variant='bodySmallText' weight='500' color='white'>
            {t('btn.submitBlue')}
          </Typography>
        </CustomButton>

        <CustomButton variant='calcGreen' onClick={() => setIsModalOpen(true)}>
          <Typography variant='bodySmallText' weight='500'>
            {t('btn.schedule')}
          </Typography>
        </CustomButton>

        <ModalOpen
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          amount={amount}
          term={term}
          pledgeType={pledgeType}
          productId={Number(currentProduct.id ?? 0)}
          rate={nominalRate}
        />
      </div>
    </div>
  );
};
