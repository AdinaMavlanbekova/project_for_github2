import styles from './OffersSlider.module.scss';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { type FC, useId } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { useTranslation } from 'react-i18next';
import type { OffersSliderProps } from '../types/types';
import { CustomButton, Typography } from '@/ui';
import { IconNext, IconPrev } from '@/assets/icons';
import { normalizeToSix } from '@/utils/helpers/normalazeSwiperToSix';

export const OffersSlider: FC<OffersSliderProps> = ({
  slides,
  showCalculator = false,
  onCalculate,
  showTitle,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const rawId = useId();
  const safeId = rawId.replace(/:/g, '');

  const paginationClass = `custom-pagination-${safeId}`;
  const nextClass = `swiper-button-next-${safeId}`;
  const prevClass = `swiper-button-prev-${safeId}`;

  if (!slides?.length) return null;

  const canLoop = slides.length > 1;

  const preparedSlides = normalizeToSix(slides);

  return (
    <section>
      {showTitle && (
        <div className={styles.title}>
          <Typography variant='h2' weight={'700'} color='black'>
            {t('home.offers')}
          </Typography>
          <Typography variant='title' weight={'500'} color='greyTitle'>
            {t('home.offers2')}
          </Typography>
        </div>
      )}

      <div className={styles.swiperWrapper}>
        <Swiper
          key={slides.map((s) => s.id).join('-')}
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1.2}
          centeredSlides={true}
          initialSlide={0}
          loop={canLoop}
          autoplay={
            canLoop ? { delay: 3000, disableOnInteraction: false } : false
          }
          navigation={{
            nextEl: `.${nextClass}`,
            prevEl: `.${prevClass}`,
          }}
          pagination={{
            el: `.${paginationClass}`,
            clickable: true,
          }}
          className={styles.swiper}
        >
          {preparedSlides.map((slide, idx) => (
            <SwiperSlide key={`${slide.id ?? 'slide'}-${idx}`}>
              <div className={styles.slideContent}>
                <div className={styles.sliderImg}>
                  <img src={slide.image} alt={slide.title || ''} />
                  {/* <img src={toAbs(slide.image)} alt={slide.title || ''} /> */}
                </div>

                <div className={styles.fixedButtons}>
                  <CustomButton
                    variant='submitBlue'
                    onClick={() => navigate('/loanApplication')}
                  >
                    <Typography
                      variant='bodySmallText'
                      weight={'500'}
                      color='white'
                    >
                      {t('btn.submitBlue')}
                    </Typography>
                  </CustomButton>

                  {showCalculator && (
                    <CustomButton
                      variant='creditsWhite'
                      onClick={() => onCalculate?.()}
                    >
                      <Typography
                        variant='bodySmallText'
                        weight={'500'}
                        color='black'
                      >
                        {t('btn.calculateLoan')}
                      </Typography>
                    </CustomButton>
                  )}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className={`${styles.navPrev} ${prevClass}`}>
          <IconPrev />
        </div>
        <div className={`${styles.navNext} ${nextClass}`}>
          <IconNext />
        </div>

        <div className={paginationClass} />
      </div>
    </section>
  );
};
