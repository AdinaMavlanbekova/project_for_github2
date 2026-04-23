import styles from './ConsumerCredit.module.scss';
import { type FC } from 'react';
import { MultiContainer, Typography } from '@/ui';
import { TwoMen } from '@/assets/images';
import { useCreditOpen } from '../../api/useCreditOpen';
import { useParams } from 'react-router';

export const ConsumerCredit: FC = () => {
  const { slug } = useParams();
  const { data, isLoading, error } = useCreditOpen(slug);

  const advantagesCredit = [
    {
      id: '1',
      title: 'Индивидуальный подход',
      text: 'Персональные условия для каждого клиента ',
    },
    {
      id: '2',
      title: 'Гибкие условия',
      text: 'Возможность подобрать ставку и срок, подходящие именно вам.',
    },
    {
      id: '3',
      title: 'Быстрое оформление',
      text: 'Решение по кредиту в течение 1–3 дней.',
    },
    {
      id: '4',
      title: 'Минимум документов',
      text: 'Упращянный пакет документов для подачи ',
    },
  ];

  if (isLoading) return <div>Loading...</div>;
  if (error || !data) return <div>Ошибка загрузки</div>;

  return (
    <section>
      <MultiContainer>
        <div className={styles.blockWrapper}>
          <div className={styles.title}>
            <Typography variant='h2' weight='700' color='black'>
              {data.advantages_title}
            </Typography>
            <Typography variant='title' weight='500' color='greyTitle'>
              Что отличает нас от других финансовых организаций
            </Typography>
          </div>

          <div className={styles.cardWrapper}>
            {advantagesCredit.map((card) => (
              <div className={styles.card} key={card.id}>
                <div className={styles.img}>
                  <img src={TwoMen} alt='icon' />
                </div>
                <Typography variant='subTitle' weight='600' color='white'>
                  {card.title}
                </Typography>
                <Typography variant='bodySmallText' weight='400' color='white2'>
                  {card.text}
                </Typography>
              </div>
            ))}
          </div>
        </div>
      </MultiContainer>
    </section>
  );
};
