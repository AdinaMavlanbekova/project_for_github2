import styles from './Acordeon.module.scss';
import { type FC } from 'react';
import type { AcordeonProps } from '../../types';
import { Typography } from '@/ui';
import { IconAnswer, IconArrowDown, IconArrowUp } from '@/assets/icons';

export const Acordeon: FC<AcordeonProps> = ({ items, openId, onToggle }) => {
  return (
    <section>
      <div className={styles.wrapper}>
        <Typography
          className={styles.title}
          variant='subTitle'
          weight='500'
          color='black'
        >
          <IconAnswer />
          Общие вопросы
        </Typography>

        {items.map((item) => {
          const isOpen = item.id === openId;

          return (
            <div key={item.id}>
              <div className={styles.item}>
                <button
                  type='button'
                  className={styles.header}
                  onClick={() => onToggle(item.id)}
                >
                  <Typography
                    variant='bodySmallText'
                    weight='500'
                    color='black'
                  >
                    {item.question}
                  </Typography>

                  <span className={styles.icon}>
                    {isOpen ? <IconArrowUp /> : <IconArrowDown />}
                  </span>
                </button>

                {isOpen && (
                  <div className={styles.body}>
                    <Typography
                      variant='bodySmallText'
                      weight='400'
                      color='grey2'
                    >
                      {item.answer}
                    </Typography>
                  </div>
                )}
              </div>
              <hr className={styles.hr} />
            </div>
          );
        })}
      </div>
    </section>
  );
};
