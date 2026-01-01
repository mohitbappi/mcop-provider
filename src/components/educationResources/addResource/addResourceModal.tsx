import { ModalRefProps } from '@/lib/models/modalComponent';
import { useTranslations } from 'next-intl';
import { forwardRef, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ModalComponent } from '@/components/modal';
import { ITabsData } from '@/lib/models/tabs';
import { onClearAllFields } from '@/lib/redux/addUserSlice/addUserSlice';
import { EduResourceTypes } from '@/utils/enums';
import { Tabs } from '@/components/tabs';
import { AddResourceForm } from './addResourceForm';
import { ResourceListingData } from '@/lib/models/eduResourceStateModel';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { hasPermissions } from '@/utils/helpers';

interface AddResourceModalProps {
  resourceData?: ResourceListingData | null;
  isEdit?: boolean;
  editLabel?: string;
  onCancel: () => void;
  selectedTabVal: EduResourceTypes;
}

const addResourceModal = (
  props: AddResourceModalProps,
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const t = useTranslations();
  const { resourceData, isEdit, editLabel, onCancel, selectedTabVal } =
    props || {};
  const dispatch = useDispatch();
  const currentSelectedTab =
    selectedTabVal === EduResourceTypes.preOp ||
    selectedTabVal === EduResourceTypes.postOp
      ? EduResourceTypes.article
      : selectedTabVal;
  const [selectedTab, setSelectedTab] = useState(currentSelectedTab.toString());

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  useEffect(() => {
    const currentSelectedTab =
      selectedTabVal === EduResourceTypes.preOp ||
      selectedTabVal === EduResourceTypes.postOp
        ? EduResourceTypes.article
        : selectedTabVal;
    setSelectedTab(currentSelectedTab ?? EduResourceTypes.article);
  }, [selectedTabVal]);

  const addResourceTabs: ITabsData[] = [
    hasPermissions(userData?.role, 'addArticleER', rolesConfig) && {
      label: `${t('article')}`,
      value: EduResourceTypes.article,
    },
    hasPermissions(userData?.role, 'addGuideER', rolesConfig) && {
      label: `${t('guides')}`,
      value: EduResourceTypes.guides,
    },
    hasPermissions(userData?.role, 'addFaqER', rolesConfig) && {
      label: `${t('faqs')}`,
      value: EduResourceTypes.faqs,
    },
  ].filter((tab) => tab !== false) as ITabsData[];

  useEffect(() => {
    if (
      addResourceTabs.length > 0 &&
      !addResourceTabs.some((tab) => tab.value === selectedTab)
    ) {
      setSelectedTab(addResourceTabs[0].value);
    }
  }, [addResourceTabs]);

  return (
    <ModalComponent
      ref={ref}
      title={editLabel ?? `${t('addResource')}`}
      onClose={() => {
        dispatch(onClearAllFields());
      }}
      width='w-[780px]'
      height={
        selectedTab === EduResourceTypes.article
          ? 'mx:h-[700px] lg:h-[780px] sm:h-full'
          : EduResourceTypes.guides
            ? 'mx:h-[650px] sm:h-full'
            : 'mx:h-[550px] sm:h-full'
      }
    >
      <div className='flex flex-col h-full'>
        {!isEdit && (
          <>
            <div className='xs:w-full mb-7'>
              <Tabs
                key={'resource_modal'}
                tabsData={addResourceTabs}
                onValueChange={(_, val) => {
                  setSelectedTab(val);
                  dispatch(onClearAllFields());
                }}
                defaultValue={selectedTab}
                tabClassName={addResourceTabs.length}
              />
            </div>
          </>
        )}
        <div className='flex-grow overflow-y-auto pb-20'>
          <AddResourceForm
            resourceData={resourceData}
            selectedTab={selectedTab}
            isEdit={isEdit}
            onCancel={onCancel}
          />
        </div>
      </div>
    </ModalComponent>
  );
};

export const AddResourceModal = forwardRef(addResourceModal);
