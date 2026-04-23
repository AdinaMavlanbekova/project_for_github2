import styles from './AllCards.module.scss';
import { useVacancies } from '../../api/useVacancies';
import { Link } from 'react-router-dom';
import { type FC } from 'react';
import { MultiContainer, Typography, VacanciesCard } from '@/ui';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { useTranslation } from 'react-i18next';

export const AllCards: FC = () => {
  const { t } = useTranslation();
  const { data: items = [], isLoading, error } = useVacancies();

  return (
    <section>
      <MultiContainer className={styles.wrapper}>
        <QueryBlock
          isLoading={isLoading}
          error={error}
          errorText={t('error.errorMsg')}
        >
          {items.length === 0 ? (
            <Typography weight='500' variant='text'>
              {t('vacancy.empty')}
            </Typography>
          ) : (
            items.map((vacancy) => {
              const cardItem = {
                id: String(vacancy.id),
                slug: vacancy.slug,
                title: vacancy.title,
                region: vacancy.region,
                department: vacancy.department,
                subtitle: vacancy.subtitle,
                schedule: vacancy.schedule,
                employment_type: vacancy.employment_type,
              };
              return (
                <Link to={`/vacancies/${vacancy.slug}`} key={vacancy.id}>
                  <VacanciesCard item={cardItem} />
                </Link>
              );
            })
          )}
        </QueryBlock>
      </MultiContainer>
    </section>
  );
};
