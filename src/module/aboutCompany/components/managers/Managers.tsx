import styles from './Managers.module.scss';
import { type FC, useState } from 'react';
import { MultiContainer, Typography } from '@/ui';
import { Filter } from '@/ui/filter/view/Filter';
import { useTranslation } from 'react-i18next';
import type { IAboutResponse } from '../../types';

type Props = {
  rulers: IAboutResponse['rulers'];
};

export const Managers: FC<Props> = ({ rulers }) => {
  const { t } = useTranslation();
  const [filterType, setFilterType] = useState<'sovetDir' | 'pravlenie'>(
    'sovetDir',
  );

  if (!rulers?.length) return null;

  const filteredArr = rulers.filter((item) => item.type === filterType);

  return (
    <section id='managers'>
      <MultiContainer>
        <div className={styles.title}>
          <Typography variant='h2' weight='700' color='black'>
            Информация о руководителях
          </Typography>
          <Typography variant='title' weight='500' color='greyTitle'>
            Приемные дни о членах правления и совета директоров
          </Typography>
        </div>

        <Filter
          value={filterType}
          onChange={(val) => setFilterType(val)}
          options={[
            { value: 'sovetDir', label: t('btn.directors') },
            { value: 'pravlenie', label: t('btn.government') },
          ]}
        />

        <div className={styles.cardWrapper}>
          {filteredArr.map((i, idx) => (
            <div className={styles.card} key={idx}>
              <Typography variant='text' weight='600' color='black'>
                {i.text}
              </Typography>
            </div>
          ))}
        </div>
      </MultiContainer>
    </section>
  );
};
