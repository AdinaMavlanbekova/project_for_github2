import styles from './CalcForm.module.scss';
import { type FC, useMemo, useEffect } from 'react';
import type { PledgeType, CalcFormProps } from '../../type/types';
import { Typography } from '@/ui/typography/view/Typography';
import { Dropdown } from '@/ui/dropdowns/view/Dropdown';
import { useCredits } from '@/module/credits/api/useCredits';
import { clamp, fmt } from '@/utils/constants/constants';
import { useTranslation } from 'react-i18next';

export const CalculatorForm: FC<CalcFormProps> = ({
  state,
  minAmount,
  maxAmount,
  allowedTerms,
}) => {
  const {
    creditType,
    setCreditType,
    pledgeType,
    setPledgeType,
    amount,
    setAmount,
    inputValue,
    setInputValue,
    term,
    setTerm,
    termInput,
    setTermInput,
  } = state;

  const { t } = useTranslation();
  const { data: credits = [] } = useCredits();

  const MIN = minAmount;
  const MAX = maxAmount;

  const amountMarks = useMemo(() => {
    if (MIN <= 0 || MAX <= 0) return [MIN, MAX];

    const logMin = Math.log10(MIN);
    const logMax = Math.log10(MAX);

    const p1 = 10 ** Math.round(logMin + (logMax - logMin) / 3);
    const p2 = 10 ** Math.round(logMin + ((logMax - logMin) * 2) / 3);

    return Array.from(new Set([MIN, p1, p2, MAX])).sort((a, b) => a - b);
  }, [MIN, MAX]);

  const amountToPos = (value: number) => {
    const x = clamp(value, MIN, MAX);

    if (amountMarks.length < 4) {
      const t = (x - MIN) / Math.max(MAX - MIN, 1);
      return t * 300;
    }

    const [a0, a1, a2, a3] = amountMarks;

    if (x <= a1) {
      const t = (x - a0) / Math.max(a1 - a0, 1);
      return t * 100;
    }

    if (x <= a2) {
      const t = (x - a1) / Math.max(a2 - a1, 1);
      return 100 + t * 100;
    }

    const t = (x - a2) / Math.max(a3 - a2, 1);
    return 200 + t * 100;
  };

  const posToAmount = (posValue: number) => {
    const pos = clamp(posValue, 0, 300);

    if (amountMarks.length < 4) {
      const t = pos / 300;
      return Math.round(MIN + (MAX - MIN) * t);
    }

    const [a0, a1, a2, a3] = amountMarks;

    if (pos <= 100) {
      const t = pos / 100;
      return Math.round(a0 + (a1 - a0) * t);
    }

    if (pos <= 200) {
      const t = (pos - 100) / 100;
      return Math.round(a1 + (a2 - a1) * t);
    }

    const t = (pos - 200) / 100;
    return Math.round(a2 + (a3 - a2) * t);
  };

  const amountProgress = amountToPos(amount) / 3;

  const rawMinTerm = allowedTerms.length ? Math.min(...allowedTerms) : 3;
  const rawMaxTerm = allowedTerms.length ? Math.max(...allowedTerms) : 120;

  const minTerm = rawMinTerm;
  const maxTerm = rawMaxTerm;

  const termOptions = Array.from(
    { length: maxTerm - minTerm + 1 },
    (_, index) => minTerm + index,
  );

  const getClosestAllowedTerm = (value: number) => {
    return termOptions.reduce((prev, curr) =>
      Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev,
    );
  };

  const currentTermIndex = Math.max(
    0,
    termOptions.findIndex((m) => m === term),
  );

  const termProgress =
    termOptions.length > 1
      ? (currentTermIndex / (termOptions.length - 1)) * 100
      : 0;

  useEffect(() => {
    if (credits.length && !creditType) {
      setCreditType(String(credits[0].id));
    }
  }, [credits, creditType, setCreditType]);

  const selectedCreditValue =
    creditType || (credits.length ? String(credits[0].id) : '');

  return (
    <div className={styles.calcWrapper}>
      <Typography variant='title2' weight='600' color='black'>
        {t('home.calcCredit')}
      </Typography>

      <div className={styles.typeCredits}>
        <Typography variant='mainText' weight='500' color='greyTitle'>
          {t('home.calcGoal')}
        </Typography>
        <Dropdown
          value={selectedCreditValue}
          onChange={(value) => setCreditType(String(value))}
          options={credits.map((p) => ({
            value: String(p.id),
            label: p.title,
          }))}
          placeholder={t('home.calcGoal')}
        />
      </div>

      <div className={styles.som}>
        <Typography variant='mainText' weight='500' color='greyTitle'>
          {t('home.rates')}
        </Typography>
        <Typography variant='text' weight='500' color='greyTitle'>
          {t('home.som')}
        </Typography>
      </div>

      <div className={styles.sumCr}>
        <Typography variant='mainText' weight='500' color='greyTitle'>
          {t('home.calcSum')}
        </Typography>

        <Typography variant='text' weight='500' color='black'>
          <input
            className={styles.summaCredita}
            type='text'
            inputMode='numeric'
            value={inputValue}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^\d]/g, '');
              setInputValue(raw);

              const n = Number(raw);
              if (!Number.isNaN(n) && raw !== '') {
                setAmount(clamp(n, MIN, MAX));
              }
            }}
            onBlur={() => {
              const n = Number(inputValue.replace(/\s+/g, ''));
              const valid = isNaN(n) ? MIN : clamp(n, MIN, MAX);
              setAmount(valid);
              setInputValue(fmt(valid));
            }}
            aria-label={t('home.calcSum')}
          />
        </Typography>

        <input
          className={styles.summaRange}
          type='range'
          value={amountToPos(amount)}
          min={0}
          max={300}
          step={1}
          onChange={(e) => {
            const selectedAmount = posToAmount(Number(e.target.value));
            setAmount(selectedAmount);
            setInputValue(fmt(selectedAmount));
          }}
          aria-label={t('home.calcSum')}
          style={{ '--progress': amountProgress } as React.CSSProperties}
        />

        <div className={styles.labels}>
          {amountMarks.map((m, i) => (
            <span
              key={i}
              onClick={() => {
                setAmount(m);
                setInputValue(fmt(m));
              }}
            >
              {m.toLocaleString('ru-RU')}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.srokCr}>
        <Typography variant='mainText' weight='500' color='greyTitle'>
          {t('home.calcMonth')}
        </Typography>

        <Typography variant='text' weight='500' color='black'>
          <input
            className={styles.srokCredita}
            type='text'
            inputMode='numeric'
            value={termInput}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^\d]/g, '');
              setTermInput(raw);
            }}
            onBlur={() => {
              const n = Number(termInput);
              const valid = Number.isNaN(n)
                ? minTerm
                : getClosestAllowedTerm(n);
              setTerm(valid);
              setTermInput(String(valid));
            }}
            aria-label={t('home.calcMonth')}
          />
        </Typography>

        <input
          className={styles.summaRange}
          type='range'
          value={currentTermIndex}
          min={0}
          max={Math.max(termOptions.length - 1, 0)}
          step={1}
          onChange={(e) => {
            const index = Number(e.target.value);
            const selectedTerm = termOptions[index] ?? minTerm;
            setTerm(selectedTerm);
            setTermInput(String(selectedTerm));
          }}
          style={{ '--progress': termProgress } as React.CSSProperties}
          aria-label={t('home.calcMonth')}
        />

        <div className={styles.labels}>
          <span
            onClick={() => {
              setTerm(minTerm);
              setTermInput(String(minTerm));
            }}
          >
            {minTerm}
          </span>

          <span
            onClick={() => {
              setTerm(maxTerm);
              setTermInput(String(maxTerm));
            }}
          >
            {maxTerm}
          </span>
        </div>
      </div>

      <div className={styles.zalog}>
        <Typography variant='mainText' weight='500' color='greyTitle'>
          {t('home.calcDeposit')}
        </Typography>

        <Dropdown
          value={pledgeType}
          onChange={(v) => setPledgeType(v as PledgeType)}
          options={[
            { value: 'guaranteed', label: 'Под поручительство' },
            { value: 'immovable', label: 'Под недвижимое имущество' },
            { value: 'movable', label: 'Под движимое имущество' },
          ]}
          placeholder={t('home.calcDeposit')}
        />
      </div>

      <div>
        <Typography variant='bodySmallText' weight='400' color='red'>
          {t('home.calcRedText')}
        </Typography>
        <Typography variant='bodySmallText' weight='400' color='greyTitle'>
          {t('home.calcText')}
        </Typography>
      </div>
    </div>
  );
};
