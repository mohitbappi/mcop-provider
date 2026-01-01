import { useTranslations } from 'next-intl';
import { ResourceListingData } from '@/lib/models/eduResourceStateModel';
import { getMyArticlesAndAllArticles } from '@/utils/eduResourcesUtils';
import { GuidesSection } from './guidesSection';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { hasPermissions } from '@/utils/helpers';

interface GuideViewProps {
  resourceListingData: ResourceListingData[];
}

export const GuideView = (props: GuideViewProps) => {
  const { resourceListingData } = props;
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
      {hasPermissions(userData?.role, 'addGuideER', rolesConfig) && <GuidesSection
        title={t('myArticles')}
        articles={myArticles}
        showActionButton={hasPermissions(userData?.role, 'manageOwnER', rolesConfig)}
      />}
      <GuidesSection
        title={t('all')}
        articles={allArticles}
        showActionButton={hasPermissions(userData?.role, 'manageAllER', rolesConfig)}
      />
    </>
  );
};
