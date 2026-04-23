import styles from './CardPdf.module.scss';
import { type FC } from 'react';
import type { CardPdfProps } from '../../types';
import { CustomButton, Typography } from '@/ui';
import { IconDownload, IconPapier } from '@/assets/icons';

export const CardPdf: FC<CardPdfProps> = ({ docs }) => {
  return (
    <section>
      <div className={styles.docsWrapper}>
        {docs.map((doc) => (
          <div key={doc.id} className={styles.docCard}>
            <div className={styles.cardTop}>
              <IconPapier />
              <div className={styles.docBadge}>
                <Typography
                  className={styles.pdfGreen}
                  variant='bodySmallText'
                  weight='500'
                  color='white'
                >
                  {doc.file_type?.toUpperCase()}
                  {/* {doc.format} */}
                </Typography>
                <Typography variant='smallText' weight='500' color='greyTitle'>
                  {doc.file_size_mb} MB
                </Typography>
              </div>
            </div>

            <div className={styles.docTitle}>
              <Typography variant='mainText' weight='500' color='black'>
                {doc.title}
              </Typography>
            </div>

            <CustomButton
              as='a'
              href={doc.file_url}
              download
              target='_blank'
              rel='noopener noreferrer'
              variant='whiteDownload'
            >
              <Typography
                className={styles.button}
                variant='bodySmallText'
                weight='500'
                color='black'
              >
                <IconDownload />
                Скачать
              </Typography>
            </CustomButton>
          </div>
        ))}
      </div>
    </section>
  );
};
