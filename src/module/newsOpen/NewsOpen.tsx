import { NewsConditions } from './components/newsConditions/NewsConditions';
import { type FC } from 'react';
import { OtherNews } from './components/otherNews/OtherNews';

export const NewsOpen: FC = () => {
  return (
    <div>
      <NewsConditions />
      <OtherNews />
    </div>
  );
};
