import { useMemo, type FC } from 'react';
import { NavLink } from 'react-router';
import styles from './OtherNews.module.scss';
import { Typography, NewsCard, CustomButton, MultiContainer } from '@/ui';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { useNews } from '@/module/news/api/useNews';
import { mapNewsToCard } from '@/utils/helpers/mapNewsToCard';
import { useTranslation } from 'react-i18next';

export const OtherNews: FC = () => {
  const { t } = useTranslation();
  const { data, isLoading, error } = useNews({
    page: 1,
    pageSize: 3,
    type: 'news',
  });

  const cards = useMemo(() => {
    const list = data?.results ?? [];
    return list.slice(0, 3).map(mapNewsToCard);
  }, [data]);

  return (
    <section>
      <MultiContainer className={styles.otherNews}>
        <div className={styles.title}>
          <Typography
            variant='title'
            color='black'
            weight='700'
            className={styles.news}
          >
            Новости и события
          </Typography>
        </div>

        <QueryBlock
          isLoading={isLoading}
          error={error}
          errorText={t('error.errorMsg')}
        >
          <div className={styles.cards}>
            {cards.map((item) => (
              <NavLink
                key={item.id}
                to={`/news/${item.slug}`}
                className={styles.cardLink}
              >
                <NewsCard item={item} />
              </NavLink>
            ))}
          </div>
        </QueryBlock>

        <NavLink to='/news'>
          <CustomButton variant='calcGreen' className={styles.btn}>
            Все новости
          </CustomButton>
        </NavLink>
      </MultiContainer>
    </section>
  );
};
