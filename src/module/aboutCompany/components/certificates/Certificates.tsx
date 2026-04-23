import styles from './Certificates.module.scss';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Typography } from '@/ui';
import 'swiper/css';
import 'swiper/css/navigation';
import { normalizeToSix } from '@/utils/helpers/normalazeSwiperToSix';
import type { IAboutResponse } from '../../types';

type Props = {
  certificates: IAboutResponse['certificates'];
};

export const Certificate: FC<Props> = ({ certificates }) => {
  const { t } = useTranslation();

  if (!certificates?.length) return null;

  const preparedCertificates = normalizeToSix(certificates ?? []);

  return (
    <section>
      <div className={styles.swiperWidth}>
        <div className={styles.titles}>
          <Typography color='black' weight={'700'} variant='h2'>
            {t('about.certificates')}
          </Typography>
          <Typography color='greyTitle' weight={'500'} variant='h3'>
            {t('about.certificates2')}
          </Typography>
        </div>
        <div className={styles.sliderWrapper}>
          <button className={styles.prevBtn}></button>
          <Swiper
            modules={[Autoplay, Navigation]}
            loop={true}
            slidesPerView={3}
            spaceBetween={20}
            grabCursor
            allowTouchMove
            autoplay={{ delay: 10000, disableOnInteraction: false }}
            className={styles.swiper}
            navigation={{
              nextEl: `.${styles.nextBtn}`,
              prevEl: `.${styles.prevBtn}`,
            }}
            breakpoints={{
              0: { slidesPerView: 1.3, spaceBetween: 5 },
              768: { slidesPerView: 3, spaceBetween: 20 },
            }}
          >
            {preparedCertificates.map((i, idx) => (
              <SwiperSlide className={styles.slide} key={`${i.id}-${idx}`}>
                <div className={styles.revCards}>
                  <div className={styles.img}>
                    <img src={i.image} alt={i.title} title={i.title} />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <button className={styles.nextBtn}></button>
        </div>
      </div>
    </section>
  );
};
