import styles from './ReviewBlock.module.scss';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import type { Props } from '../types/types';
import { CardReview, MultiContainer, Typography } from '@/ui';
import 'swiper/css';
import 'swiper/css/navigation';
import { normalizeToSix } from '@/utils/helpers/normalazeSwiperToSix';
import { useBreakpoints } from '@/utils/hooks/useMatchMedia';

export const ReviewBlockUI: FC<Props> = ({ reviews }) => {
  const { t } = useTranslation();
  const { isMobile, isTablet } = useBreakpoints();
  const isScrollable = isMobile || isTablet;

  if (!reviews.length) return null;

  const preparedReviews = normalizeToSix(reviews);

  return (
    <section>
      <div className={styles.swiperWidth}>
        <div className={styles.titles}>
          <Typography color='black' weight={'700'} variant='h2'>
            {t('home.review')}
          </Typography>
          <Typography color='greyTitle' weight={'500'} variant='h3'>
            {t('home.review2')}
          </Typography>
        </div>
        <div className={styles.sliderWrapper}>
          {isScrollable ? (
            <MultiContainer>
              <div className={styles.scrollContainer}>
                {preparedReviews.map((r, idx) => (
                  <div className={styles.scrollItem} key={idx}>
                    <CardReview text={r.review_text} name={r.author_name} />
                  </div>
                ))}
              </div>
            </MultiContainer>
          ) : (
            <>
              <button className={styles.prevBtn}></button>
              <Swiper
                modules={[Autoplay, Navigation]}
                loop={true}
                slidesPerView={3}
                spaceBetween={20}
                autoplay={{ delay: 10000 }}
                className={styles.swiper}
                navigation={{
                  nextEl: `.${styles.nextBtn}`,
                  prevEl: `.${styles.prevBtn}`,
                }}
              >
                {preparedReviews.map((r, idx) => (
                  <SwiperSlide className={styles.slide} key={idx}>
                    <div className={styles.revCards}>
                      <CardReview text={r.review_text} name={r.author_name} />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <button className={styles.nextBtn}></button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
