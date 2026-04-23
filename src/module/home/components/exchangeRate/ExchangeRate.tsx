import { MultiContainer, Typography } from '@/ui';
import type { FC } from 'react';
import styles from './ExchangeRate.module.scss';
import { useValute } from '../../api/useHome';
import { useTranslation } from 'react-i18next';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';

const formatCashUpdatedAt = (iso: string) => {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${dd}.${mm}.${yyyy} ${hh}.${min}`;
};

export const ExchangeRate: FC = () => {
  const { t } = useTranslation();
  const { data: valute, isLoading, isError } = useValute();
  const updatedAt = valute?.length
    ? formatCashUpdatedAt(valute[0].cash_updated_at)
    : null;

  return (
    <MultiContainer id='exchange'>
      <section className={styles.rates}>
        <header className={styles.head}>
          <Typography
            className={styles.title}
            color='black'
            weight='700'
            variant='h4'
          >
            {t('home.ratesExc')}
          </Typography>
          <Typography
            className={styles.updated}
            variant='subTitle2'
            weight='500'
            color='greyTitle'
          >
            {t('home.ratesUp')}: {updatedAt}
          </Typography>
        </header>

        <div className={styles.cardScroll}>
          <div className={styles.card}>
            <div className={styles.table}>
              <div className={styles.tableBgc}>
                <div className={styles.topBgc}>
                  <Typography variant='title' weight='600' color='white'>
                    {t('home.rates')}
                  </Typography>
                  <Typography variant='title' weight='600' color='white'>
                    {t('home.ratesCash')}
                  </Typography>
                  <Typography variant='title' weight='600' color='white'>
                    {t('home.officialExc')}
                  </Typography>
                </div>
                <div className={styles.bottomBgc}>
                  <p></p>
                  <Typography
                    className={styles.buySale}
                    variant='title2'
                    weight='600'
                    color='white'
                  >
                    <div>{t('home.ratesBuy')}</div>
                    <div>{t('home.ratesSale')}</div>
                  </Typography>
                  <Typography
                    className={styles.kurs}
                    variant='title2'
                    weight='600'
                    color='white'
                  >
                    {t('home.rateExc')}
                  </Typography>
                </div>
              </div>

              <QueryBlock
                isLoading={isLoading}
                error={isError}
                errorText={t('error.errorMsg')}
              >
                {valute?.length ? (
                  <>
                    {valute?.map((item) => (
                      <div key={item.currency} className={styles.catalog}>
                        <div className={styles.valuteBlock}>
                          <div className={styles.codeName}>
                            <div>
                              <Typography
                                variant='title'
                                weight='600'
                                color='blue'
                                className={styles.curCode}
                              >
                                {item.currency}
                              </Typography>
                              <Typography
                                variant='subTitle'
                                weight='500'
                                color='greyTitle'
                                className={styles.curName}
                              >
                                {item.currency}
                              </Typography>
                            </div>
                          </div>
                          <div className={styles.buySell}>
                            <div>
                              <Typography
                                variant='title'
                                weight='600'
                                color='green'
                              >
                                {item.buy}
                              </Typography>
                              <Typography
                                variant='subTitle'
                                weight='500'
                                color='greyTitle'
                              >
                                сом
                              </Typography>
                            </div>
                            <div className={styles.sell}>
                              <Typography
                                variant='title'
                                weight='600'
                                color='red'
                              >
                                {item.sell}
                              </Typography>
                              <Typography
                                variant='subTitle'
                                weight='500'
                                color='greyTitle'
                              >
                                сом
                              </Typography>
                            </div>
                          </div>
                          <div className={styles.official}>
                            <Typography
                              variant='title'
                              weight='600'
                              color='blue'
                            >
                              {item.nbkr_rate ?? '-'}
                            </Typography>
                            <Typography
                              variant='subTitle'
                              weight='500'
                              color='greyTitle'
                            >
                              сом
                            </Typography>
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                ) : (
                  <Typography variant='smallText' weight='400' color='red'>
                    {t('error.errorMsg')}
                  </Typography>
                )}
              </QueryBlock>
            </div>

            <div className={styles.note}>
              <Typography variant='mainText' weight='700' color='greyTitle'>
                {t('home.ratesNote')}:
              </Typography>
              <Typography variant='mainText' weight='400' color='grey2'>
                {t('home.noteText')}
              </Typography>
            </div>
          </div>
        </div>
      </section>
    </MultiContainer>
  );
};
