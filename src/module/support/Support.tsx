import { Acordeon } from './components/acardeon/Acardeon';
import { CardPdf } from './components/cardPdf/CardPdf';
import { type FC, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MultiContainer, HeroBlock } from '@/ui';
import { Filter } from '@/ui/filter/view/Filter';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { ContactsBlock } from '../home/components/contacts/ContactsBlock';
import { useSupportDoc, useSupportFaq } from './api/useSupport';
import { useTranslation } from 'react-i18next';

const heroFaq = {
  title: 'Часто задаваемые вопросы',
  subtitle: 'Ответы на самые популярные вопросы о наших услугах',
};

const heroDoc = {
  title: 'Юридическая информация',
  subtitle: 'Официальные документы, условия и тарифы',
};

export const Support: FC = () => {
  const { t } = useTranslation();
  const [openId, setOpenId] = useState<number | null>(null);
  const [searchParams] = useSearchParams();
  const initialFilter = searchParams.get('tab') === 'doc' ? 'doc' : 'faq';
  const [filterType, setFilterType] = useState<'faq' | 'doc'>(initialFilter);

  const {
    data: faqData = [],
    isLoading: faqLoading,
    error: faqError,
  } = useSupportFaq({ enabled: filterType === 'faq' });
  const {
    data: docData = [],
    isLoading: docLoading,
    error: docError,
  } = useSupportDoc({ enabled: filterType === 'doc' });

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'doc' || tab === 'faq') {
      setFilterType(tab);
    }
  }, [searchParams]);

  useEffect(() => {
    setOpenId(null);
  }, [filterType]);

  const toggleItem = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const currentHero = filterType === 'faq' ? heroFaq : heroDoc;

  return (
    <>
      <HeroBlock item={currentHero} />
      <MultiContainer>
        <section>
          <Filter
            value={filterType}
            onChange={(val) => setFilterType(val)}
            options={[
              { value: 'faq', label: 'FAQ' },
              { value: 'doc', label: 'Документы' },
            ]}
          />

          {filterType === 'faq' && (
            <QueryBlock
              isLoading={faqLoading}
              error={faqError}
              errorText={t('error.errorMsg')}
            >
              <Acordeon items={faqData} openId={openId} onToggle={toggleItem} />
            </QueryBlock>
          )}
          {filterType === 'doc' && (
            <QueryBlock
              isLoading={docLoading}
              error={docError}
              errorText={t('error.errorMsg')}
            >
              <CardPdf docs={docData} />
            </QueryBlock>
          )}
        </section>

        <div>
          <ContactsBlock />
        </div>
      </MultiContainer>
    </>
  );
};
