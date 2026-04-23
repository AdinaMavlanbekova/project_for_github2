import styles from './Conditions.module.scss';
import { type FC } from 'react';
import type { TVacancyDetail } from '../../types';
import { MultiContainer, Typography } from '@/ui';

export const Conditions: FC<{ data: TVacancyDetail }> = ({ data }) => {
  const toList = (v: string[] | string | null | undefined): string[] => {
    if (!v) return [];
    if (Array.isArray(v)) return v;

    return v
      .split(/\r?\n|;/g)
      .map((s) => s.trim())
      .filter(Boolean);
  };

  const sections = [
    {
      text: data.duties_text,
      list: toList(data.duties_list),
    },
    {
      text: data.candidate_text,
      list: toList(data.candidate_list),
    },
    {
      text: data.offer_text,
      list: toList(data.offer_list),
    },
  ];

  return (
    <section>
      <MultiContainer className={styles.cardWrapper}>
        {sections.map((s, i) => (
          <div className={styles.card} key={i}>
            <Typography variant='subTitle' weight='700' color='black'>
              {s.text}
            </Typography>

            {s.list.length > 0 && (
              <ul className={styles.list}>
                {s.list.map((li, idx) => (
                  <li key={idx}>
                    <Typography
                      variant='bodySmallText'
                      weight='400'
                      color='black'
                    >
                      {li}
                    </Typography>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </MultiContainer>
    </section>
  );
};
