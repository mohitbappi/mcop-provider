import { useTranslations } from 'next-intl';
import { ArticleSection } from './articleSection';
import { ResourceListingData } from '@/lib/models/eduResourceStateModel';
import { getMyArticlesAndAllArticles } from '@/utils/eduResourcesUtils';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { useEffect, useState } from 'react';
import { hasPermissions } from '@/utils/helpers';

interface ArticleViewProps {
  resourceListingData: ResourceListingData[];
}

export const ArticleView = (props: ArticleViewProps) => {
  const { resourceListingData } = props || {};
  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );
  
  const { myArticles, allArticles } = getMyArticlesAndAllArticles(
    parseInt(userData?.pId ?? '0'),
    resourceListingData,
  );
  const t = useTranslations();

  return (
    <>
      {hasPermissions(userData?.role, 'addArticleER', rolesConfig) && <ArticleSection
        title={t('myArticles')}
        articles={myArticles}
        showActionButton={hasPermissions(userData?.role, 'manageOwnER', rolesConfig)}
      />}
      <ArticleSection
        title={t('all')}
        articles={allArticles}
        showActionButton={hasPermissions(userData?.role, 'manageAllER', rolesConfig)}
      />
    </>
  );
};
