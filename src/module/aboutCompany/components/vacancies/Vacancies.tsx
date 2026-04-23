import styles from './Vacancies.module.scss';
import { useNavigate, Link } from 'react-router-dom';
import { type FC, useMemo } from 'react';
import type { TVacancy } from '@/module/vacancies/types';
import { CustomButton, MultiContainer, Typography, VacanciesCard } from '@/ui';
import { useVacancies } from '@/module/vacancies/api/useVacancies';
import { type VacancyCardItem } from '@/ui/cards/vacancies/type/types';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { useTranslation } from 'react-i18next';

export const Vacancies: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: items = [], isLoading, error } = useVacancies();

  const top3 = useMemo(() => items.slice(0, 3), [items]);

  return (
    <section id='aboutVacancies'>
      <MultiContainer>
        <div className={styles.title}>
          <Typography variant='h2' weight='700' color='black'>
            {t('vacancy.title')}
          </Typography>
          <Typography variant='title' weight='500' color='greyTitle'>
            {t('vacancy.subtitle')}
          </Typography>
        </div>

        <QueryBlock
          isLoading={isLoading}
          error={error}
          errorText={t('error.errorMsg')}
        >
          <div className={styles.cardWrapper}>
            {top3.map((vacancy: TVacancy) => {
              const cardItem: VacancyCardItem = {
                id: String(vacancy.id),
                slug: vacancy.slug,
                title: vacancy.title,
                subtitle: vacancy.subtitle,
                department: vacancy.department,
                region: vacancy.region,
                schedule: vacancy.schedule,
                employment_type: vacancy.employment_type,
              };

              return (
                <Link
                  key={vacancy.id}
                  to={`/vacancies/${vacancy.slug}`}
                  state={{ vacancy: cardItem }}
                >
                  <VacanciesCard item={cardItem} />
                </Link>
              );
            })}
          </div>
        </QueryBlock>

        <div className={styles.navButton}>
          <CustomButton
            onClick={() => navigate('/vacancies')}
            variant='greenBorder'
          >
            <Typography variant='bodySmallText' weight='500'>
              {t('vacancy.allVac')}
            </Typography>
          </CustomButton>
        </div>
      </MultiContainer>
    </section>
  );
};
