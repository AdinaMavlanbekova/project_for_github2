import styles from './History.module.scss';
import { type FC, useState } from 'react';
import { MultiContainer, Typography } from '@/ui';
import type { IAboutResponse } from '../../types';
import { IconArrowDown, IconArrowUp } from '@/assets/icons';

type Props = {
  history: IAboutResponse['history'];
};

export const History: FC<Props> = ({ history }) => {
  const [openCardId, setOpenCardId] = useState<number | string | null>(null);

  const toggleCard = (id: number | string) => {
    setOpenCardId((prev) => (prev === id ? null : id));
  };

  if (!history?.length) return null;

  return (
    <section id='aboutHistory'>
      <MultiContainer>
        <Typography
          className={styles.title}
          variant='h2'
          weight='700'
          color='black'
        >
          История развития
        </Typography>

        <div className={styles.cardsWrapper}>
          {history.map((card, idx) => {
            const isOpen = openCardId === card.id;

            const cardContent = (
              <div
                className={`${styles.card} ${isOpen ? styles.cardOpen : ''}`}
              >
                <div className={styles.cardHeader}>
                  <Typography
                    variant='bodySmallText'
                    weight='500'
                    color='white'
                    className={styles.year}
                  >
                    {card.year}
                  </Typography>

                  <button
                    type='button'
                    className={styles.dropdownButton}
                    onClick={() => toggleCard(card.id)}
                    aria-expanded={isOpen}
                  >
                    {isOpen ? <IconArrowUp /> : <IconArrowDown />}
                  </button>
                </div>

                <div className={styles.cardBody}>
                  {!isOpen ? (
                    <Typography
                      variant='text'
                      weight='400'
                      color='black'
                      className={`${styles.titleText} ${
                        isOpen ? styles.titleTextOpen : ''
                      }`}
                    >
                      {card.title}
                    </Typography>
                  ) : (
                    <Typography
                      variant='text'
                      weight='400'
                      color='black'
                      className={styles.descriptionText}
                    >
                      {card.description}
                    </Typography>
                  )}
                </div>
              </div>
            );

            return (
              <div className={styles.row} key={card.id}>
                {idx % 2 === 0 ? (
                  <>
                    {cardContent}
                    <div className={styles.dot}></div>
                    <div className={styles.empty}></div>
                  </>
                ) : (
                  <>
                    <div className={styles.empty}></div>
                    <div className={styles.dot}></div>
                    {cardContent}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </MultiContainer>
    </section>
  );
};
