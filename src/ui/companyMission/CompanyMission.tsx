import styles from './CompanyMission.module.scss';
import { type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdvatagesCard } from '@/ui/cards/advantages/view/AdvantagesCards.tsx';
import { MissionBar, MissionDarts, MissionMsg, TwoMen } from '@/assets/images';
import { CustomButton, MultiContainer, Typography } from '@/ui';
import { useTranslation } from 'react-i18next';
import type { CompanyMissionProps } from '@/module/home/types';

export const CompanyMission: FC<CompanyMissionProps> = ({ comMission }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const icons = [MissionDarts, TwoMen, MissionBar, MissionMsg];

  const missionTitles = [
    'home.ourGoal',
    'home.customerFocus',
    'home.development',
    'home.quality',
  ];

  const missionCards = Array.from({ length: 4 }, (_, idx) => {
    const item = comMission?.[idx];
    return {
      id: item?.id ?? idx,
      title: t(missionTitles[idx]),
      subtitle: item?.text ?? 'Описание',
      icon: <img src={icons[idx]} alt={item?.title ?? `card-${idx}`} />,
    };
  });

  return (
    <section id='companyMission'>
      <MultiContainer className={styles.blockWrapper}>
        <div className={styles.title}>
          <Typography variant={'h2'} weight={'700'} color={'black'}>
            {t('home.companyMission')}
          </Typography>
          <Typography variant={'title'} weight={'500'} color={'greyTitle'}>
            {t('home.companyMission2')}
          </Typography>
        </div>
        <div className={styles.cardsBut}>
          <div className={styles.cards}>
            <AdvatagesCard array={missionCards} light={true} />
          </div>

          <CustomButton
            variant='greenBorder'
            onClick={() => navigate('/about')}
          >
            <Typography weight={'500'} variant='bodySmallText'>
              {t('btn.more')}
            </Typography>
          </CustomButton>
        </div>
      </MultiContainer>
    </section>
  );
};
