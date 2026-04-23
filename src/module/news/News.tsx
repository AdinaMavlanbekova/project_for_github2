import { useMemo, useState, type FC, useEffect } from 'react';
import type { NewsFilterType } from './types';
import { HeroBlock } from '@/ui/heroBlock/view/HeroBlock';
import { MultiContainer, NewsCard } from '@/ui';
import { Filter } from '@/ui/filter/view/Filter';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { useTranslation } from 'react-i18next';
import { CustomPagination } from './components/customPagination/CustomPagination';
import { useNews } from './api/useNews';
import { NavLink } from 'react-router';
import { mapNewsToCard } from '@/utils/helpers/mapNewsToCard';
import styles from './News.module.scss';
import { useBreakpoints } from '@/utils/hooks/useMatchMedia';

const heroNews = {
  title: 'Новости и события',
  subtitle: 'Следите за новостями и обновлениями компании',
};
const heroEvents = {
  title: 'Объявления',
  subtitle: 'Будьте в курсе актуальных объявлений и важных новостей компании',
};

export const News: FC = () => {
  const { t } = useTranslation();
  const [filterType, setFilterType] = useState<NewsFilterType>('news');
  const [activePage, setActivePage] = useState(1);

  const { isMobile, isTablet } = useBreakpoints();
  const itemsPerPage = isMobile ? 3 : isTablet ? 6 : 9;

  useEffect(() => {
    setActivePage(1);
  }, [filterType, itemsPerPage]);

  const { data, isLoading, error } = useNews({
    page: activePage,
    pageSize: itemsPerPage,
    type: filterType,
  });

  const currentHero = filterType === 'news' ? heroNews : heroEvents;

  const cards = useMemo(() => {
    const list = data?.results ?? [];
    return list.map(mapNewsToCard);
  }, [data]);

  return (
    <>
      <HeroBlock item={currentHero} />

      <Filter
        value={filterType}
        onChange={(val: NewsFilterType) => setFilterType(val)}
        options={[
          { value: 'news', label: t('nav.news') },
          { value: 'announcement', label: t('btn.events') },
        ]}
      />

      <QueryBlock isLoading={isLoading} error={error} minHeight={300}>
        <section>
          <MultiContainer className={styles.newsWrapper}>
            {cards.map((item) => (
              <NavLink key={item.id} to={`/news/${item.slug}`}>
                <NewsCard item={item} />
              </NavLink>
            ))}
          </MultiContainer>

          {data && data.count > itemsPerPage && (
            <CustomPagination
              activePage={activePage}
              itemsPerPage={itemsPerPage}
              totalItemsCount={data.count}
              onChange={setActivePage}
            />
          )}
        </section>
      </QueryBlock>
    </>
  );
};
