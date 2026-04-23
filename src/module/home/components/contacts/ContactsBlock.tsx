import { ContactsBlockUI } from '@/ui/contactsBlockUI/view/Contacts';
import { QueryBlock } from '@/ui/queryBlock/view/QueryBlock';
import { useHome } from '../../api/useHome';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

export const ContactsBlock: FC = () => {
  const { t } = useTranslation();
  const home = useHome();

  return (
    <QueryBlock
      isLoading={home.isLoading}
      error={home.error}
      errorText={t('error.errorMsg')}
    >
      <ContactsBlockUI contacts={home.contacts} />
    </QueryBlock>
  );
};
