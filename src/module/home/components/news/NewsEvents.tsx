import styles from './NewsEvents.module.scss';
import { NavLink, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { useMemo, useState, type FC } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { IconNext, IconPrev } from '@/assets/icons';
import { CustomButton, NewsCard, Typography } from '@/ui';
import { Filter } from '@/ui/filter/view/Filter';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { useTranslation } from 'react-i18next';
import { useNews } from '@/module/news/api/useNews';
import type { NewsFilterType } from '@/module/news/types';
import { mapNewsToCard } from '@/utils/helpers/mapNewsToCard';

export const NewsEvents: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [filterType, setFilterType] = useState<NewsFilterType>('news');
  const { data, isLoading, error } = useNews({
    page: 1,
    pageSize: 6,
    type: filterType,
  });

  const MIN_SLIDES = 5;

  const cards = useMemo(() => {
    const list = data?.results ?? [];
    return list.map(mapNewsToCard);
  }, [data]);

  const extendedData =
    cards.length > 0 && cards.length < MIN_SLIDES
      ? Array.from(
          { length: MIN_SLIDES },
          (_, idx) => cards[idx % cards.length],
        )
      : cards;

  return (
    <section>
      <div className={styles.swiperWidth}>
        <div className={styles.titles}>
          <Typography color='black' weight='700' variant='h2'>
            {t('home.newsTitle')}
          </Typography>
          <Typography color='greyTitle' weight='500' variant='title'>
            {t('home.newsSubtitle')}
          </Typography>
        </div>

        <Filter
          value={filterType}
          onChange={(val) => setFilterType(val as NewsFilterType)}
          options={[
            { value: 'news', label: t('nav.news') },
            { value: 'announcement', label: t('btn.events') },
          ]}
        />

        <QueryBlock
          isLoading={isLoading}
          error={error}
          errorText={t('error.errorMsg')}
        >
          <div className={styles.swiperWrapper}>
            <button className={styles.prevBtn}>
              <IconPrev />
            </button>
            <Swiper
              modules={[Navigation, Autoplay]}
              loop={extendedData.length > 3}
              centeredSlides={true}
              navigation={{
                nextEl: `.${styles.nextBtn}`,
                prevEl: `.${styles.prevBtn}`,
              }}
              autoplay={{
                delay: 100000,
                disableOnInteraction: false,
              }}
              className={styles.swiper}
              breakpoints={{
                0: {
                  slidesPerView: 1.2,
                  spaceBetween: 16,
                  centeredSlides: false,
                },
                767: {
                  slidesPerView: 3,
                  centeredSlides: false,
                  spaceBetween: 20,
                },
                1025: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                  centeredSlides: false,
                },
              }}
            >
              {extendedData.map((item, idx) => (
                <SwiperSlide key={`${item.id}-${idx}`}>
                  <NavLink to={`/news/${item.slug}`}>
                    <NewsCard item={item} />
                  </NavLink>
                </SwiperSlide>
              ))}
            </Swiper>
            <button className={styles.nextBtn}>
              <IconNext />
            </button>
          </div>

          <CustomButton
            variant='greenBorder'
            onClick={() => navigate('/news')}
            className={styles.navButton}
          >
            <Typography variant='bodySmallText' weight='500'>
              {t('btn.allNews')}
            </Typography>
          </CustomButton>
        </QueryBlock>
      </div>
    </section>
  );
};
