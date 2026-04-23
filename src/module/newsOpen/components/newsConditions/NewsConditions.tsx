import styles from './NewsCnditions.module.scss';
import { useParams } from 'react-router-dom';
import { useEffect, type FC } from 'react';
import { MultiContainer } from '@/ui';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { Typography } from '@/ui/typography/view/Typography';
import { IconNews } from '@/assets/icons';
import { useNewsOpen } from '../../api/useNewsOpen';
import { useBreadcrumbs } from '@/ui/breadcrumbs/view/BreadcrumbsContext';
import { useTranslation } from 'react-i18next';

export const NewsConditions: FC = () => {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();

  const { data, isLoading, error } = useNewsOpen(slug);

  const { setItems } = useBreadcrumbs();
  useEffect(() => {
    if (!data) return;

    setItems([
      { label: 'Главная', to: '/' },
      { label: 'Новости', to: '/news' },
      { label: data.title },
    ]);
    return () => setItems(null);
  }, [data, setItems]);

  return (
    <>
      <MultiContainer>
        <QueryBlock
          isLoading={isLoading}
          error={error}
          errorText={t('error.errorMsg')}
        >
          {data && (
            <>
              <section className={styles.info}>
                <div className={styles.card}>
                  <Typography
                    className={styles.title}
                    variant='title'
                    weight='700'
                    color='black'
                  >
                    {data.title}
                  </Typography>
                  <div className={styles.image}>
                    <img
                      className={styles.image}
                      src={data.banner_image}
                      alt={data.title}
                    />
                  </div>

                  <Typography
                    className={styles.textAll}
                    variant='mainText'
                    weight='400'
                    color='black'
                  >
                    {data.full_content}
                  </Typography>

                  <div className={styles.date}>
                    <IconNews />
                    <Typography
                      className={styles.dateText}
                      variant='smallText'
                      weight='500'
                      color='greyTitle'
                    >
                      {data.published_at}
                    </Typography>
                  </div>
                </div>
              </section>
            </>
          )}
        </QueryBlock>
      </MultiContainer>
    </>
  );
};
