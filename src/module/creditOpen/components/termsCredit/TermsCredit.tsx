import styles from './TermsCredit.module.scss';
import { type FC } from 'react';
import { MultiContainer, Typography, CustomButton } from '@/ui';
import { IconDownload } from '@/assets/icons';
import { useCreditOpen } from '../../api/useCreditOpen';
import { useParams } from 'react-router';

export const TermsCredit: FC = () => {
  const { slug } = useParams();
  const { data, isLoading, error } = useCreditOpen(slug);

  if (isLoading) return <div>Loading...</div>;
  if (error || !data) return <div>Ошибка загрузки</div>;

  return (
    <>
      <section>
        <MultiContainer>
          <div className={styles.blockWrapper}>
            <Typography variant='h2' weight='700' color='black'>
              Условия кредитования
            </Typography>

            <div className={styles.cardWrapper}>
              {data.blocks.map((block, idx) => (
                <div className={styles.card} key={data.id}>
                  <div className={styles.content}>
                    <Typography variant='subTitle' weight='600' color='white'>
                      {block.title}
                    </Typography>

                    <div className={styles.spisok}>
                      {block.items.map((item) => (
                        <Typography
                          key={`${data.id}-${idx}`}
                          variant='bodySmallText'
                          weight='400'
                          color='white2'
                        >
                          • {item}
                        </Typography>
                      ))}
                    </div>
                  </div>

                  {block.file && (
                    <CustomButton
                      as='a'
                      href={block.file}
                      download
                      target='_blank'
                      rel='noreferrer'
                      variant='greenDownloadBtn'
                      className={styles.downloadBtn}
                    >
                      <IconDownload />
                      <Typography
                        weight='500'
                        variant='smallText'
                        color='white'
                      >
                        Скачать
                      </Typography>
                    </CustomButton>
                  )}
                </div>
              ))}
            </div>
          </div>
        </MultiContainer>
      </section>
    </>
  );
};
