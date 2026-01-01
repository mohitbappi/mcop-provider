import { useDispatch } from 'react-redux';
import { EduResourceTypes } from '@/utils/enums';
import { ArticleForm } from './resourceForms/article';
import { GuidesForm } from './resourceForms/guides';
import { FaqsForm } from './resourceForms/faqs';
import { onSearchTags } from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { ResourceListingData } from '@/lib/models/eduResourceStateModel';

export interface AddResourceFormProps {
  selectedTab: string;
  resourceData?: ResourceListingData | null;
  isEdit?: boolean;
  onCancel: () => void;
}
export const AddResourceForm = (props: AddResourceFormProps) => {
  const { selectedTab, resourceData, isEdit = false, onCancel } = props || {};
  const dispatch = useDispatch();

  const onSearchArticleTags = (val: string) => {
    dispatch(
      onSearchTags({
        offset: 0,
        limit: 5,
        search: val,
      }),
    );
  };

  const getResourceForm = () => {
    switch (selectedTab) {
      case EduResourceTypes.article.toString():
        return (
          <ArticleForm
            resourceData={resourceData}
            onSearchTags={onSearchArticleTags}
            isEdit={isEdit}
            onCancel={onCancel}
          />
        );
      case EduResourceTypes.guides.toString():
        return (
          <GuidesForm
            resourceData={resourceData}
            isEdit={isEdit}
            onCancel={onCancel}
          />
        );
      case EduResourceTypes.faqs.toString():
        return (
          <FaqsForm
            resourceData={resourceData}
            isEdit={isEdit}
            onCancel={onCancel}
          />
        );
    }
  };

  return getResourceForm();
};
