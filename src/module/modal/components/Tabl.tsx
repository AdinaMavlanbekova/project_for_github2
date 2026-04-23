import styles from './Tabl.module.scss';
import { type FC } from 'react';
import type { PropsTabl } from '../type/types';
import { useTranslation } from 'react-i18next';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';

const formatValue = (value?: string | number) => {
  if (value === undefined || value === null || value === '') return '-';

  if (typeof value === 'number') {
    return new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value);
  }

  return value;
};

export const Tabl: FC<PropsTabl> = ({
  data,
  isLoading,
  error,
  repaymentType,
}) => {
  const { t } = useTranslation();
  const rows = data?.schedule ?? [];

  const totalPrincipal = rows.reduce(
    (sum: number, item) => sum + item.principal,
    0,
  );
  const lastBalance = rows[rows.length - 1]?.rem ?? 0;
  const paymentTitle =
    repaymentType === 'annuity' ? 'Аннуитетный' : 'Дифференцированный';

  return (
    <>
      <div className={styles.wrap}>
        <table className={styles.table}>
          <thead className={styles.about}>
            <tr>
              <th className={styles.th}>Месяц</th>
              <th style={{ fontWeight: '600' }} className={styles.th}>
                Дата выплаты
              </th>
              <th className={styles.th}>Основная сумма</th>
              <th className={styles.th}>Проценты</th>
              <th className={styles.th}>{paymentTitle}</th>
              <th className={styles.th}>Остаток основной суммы</th>
            </tr>
          </thead>
          <QueryBlock
            isLoading={isLoading}
            error={error}
            errorText={t('error.errorMsg')}
          >
            <tbody>
              {rows.map((item, index) => (
                <tr key={`${item.m ?? index}-${index}`}>
                  <td className={styles.td}>{formatValue(item.m)}</td>
                  <td className={styles.td}>{formatValue(item.date)}</td>
                  <td className={styles.td}>{formatValue(item.principal)}</td>
                  <td className={styles.td}>{formatValue(item.interest)}</td>
                  <td className={styles.td}>{formatValue(item.payment)}</td>
                  <td className={styles.td}>{formatValue(item.rem)}</td>
                </tr>
              ))}

              <tr className={styles.rowTotal}>
                <td className={styles.td} colSpan={2}>
                  Итого
                </td>
                <td className={styles.td}>{formatValue(totalPrincipal)}</td>
                <td className={styles.td}>
                  {formatValue(data?.total_interest)}
                </td>
                <td className={styles.td}>
                  {formatValue(data?.total_payment)}
                </td>
                <td className={styles.td}>{formatValue(lastBalance)}</td>
              </tr>
            </tbody>
          </QueryBlock>
        </table>
      </div>
    </>
  );
};
