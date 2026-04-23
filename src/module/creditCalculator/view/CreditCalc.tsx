import styles from './CreditCalc.module.scss';
import { CalculatorForm } from '@/module/creditCalculator/components/calc/CalcForm';
import { CalculatorResult } from '@/module/creditCalculator/components/result/CalcResult';
import { useNavigate } from 'react-router-dom';
import { type FC, useState, useEffect, useMemo } from 'react';
import { MultiContainer, Typography } from '@/ui';
import { useCreditSettings } from '../api/useCreditCalculator';
import { products } from '@/utils/constants/constants';
import { useTranslation } from 'react-i18next';

export const CreditCalculator: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [pledgeType, setPledgeType] = useState<
    'guaranteed' | 'movable' | 'immovable'
  >('guaranteed');
  const [creditType, setCreditType] = useState('');

  const currentProduct = products[0];

  const { data: settings } = useCreditSettings();

  const minAmount = Number(settings?.min_amount ?? 0);
  const maxAmount = Number(settings?.max_amount ?? 0);
  const nominalRate = Number(settings?.default_nominal_rate ?? 0);
  const effectiveRate = Number(settings?.default_effective_rate ?? 0);
  const allowedTerms = useMemo(
    () => settings?.allowed_terms ?? [],
    [settings?.allowed_terms],
  );

  const [amount, setAmount] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [term, setTerm] = useState(0);
  const [termInput, setTermInput] = useState('');

  useEffect(() => {
    if (minAmount > 0) {
      setAmount(minAmount);
      setInputValue(new Intl.NumberFormat('ru-RU').format(minAmount));
    }
  }, [minAmount]);

  useEffect(() => {
    if (allowedTerms.length > 0) {
      setTerm(allowedTerms[0]);
      setTermInput(String(allowedTerms[0]));
    }
  }, [allowedTerms]);

  // const { data: shortData } = useCreditShort(
  //   {
  //     amount,
  //     months: term,
  //     product_id: Number(currentProduct.id ?? 0),
  //     rate: nominalRate,
  //     pledge_type: pledgeType,
  //   },
  //   !!settings && amount > 0 && term > 0,
  // );

  // const monthly = Number(
  //   String(shortData?.monthly_payment ?? '0').replace(/\s/g, '')
  // );

  const monthly = useMemo(() => {
    if (amount <= 0 || term <= 0) return 0;
    const monthlyRate = nominalRate / 100 / 12;

    if (monthlyRate === 0) {
      return Math.round(amount / term);
    }

    const payment =
      amount * (monthlyRate / (1 - Math.pow(1 + monthlyRate, -term)));

    return Math.round(payment);
  }, [amount, term, nominalRate]);

  const state = {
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
  };

  const fmt = (n: number) => new Intl.NumberFormat('ru-RU').format(n);

  return (
    <section>
      <MultiContainer id='calculator'>
        <div className={styles.title}>
          <Typography variant='h2' weight='700' color='black'>
            {t('home.calcTitle')}
          </Typography>
          <Typography variant='title' weight='500' color='greyTitle'>
            {t('home.calcSubtitle')}
          </Typography>
        </div>

        <div className={styles.blockWrapper}>
          <CalculatorForm
            products={products}
            currentProduct={currentProduct}
            state={state}
            minAmount={minAmount}
            maxAmount={maxAmount}
            allowedTerms={allowedTerms}
          />

          <CalculatorResult
            currentProduct={currentProduct}
            amount={amount}
            term={term}
            monthly={monthly}
            pledgeType={pledgeType}
            fmt={fmt}
            onApply={() => navigate('/loanApplication')}
            nominalRate={nominalRate}
            effectiveRate={effectiveRate}
          />
        </div>
      </MultiContainer>
    </section>
  );
};
