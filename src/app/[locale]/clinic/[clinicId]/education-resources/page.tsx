'use client';

import { ArchivedButton } from '@/components/archivedButton';
import { GradientButton } from '@/components/button';
import { CommonHeader } from '@/components/commonHeader';
import DualAxisSortableList from '@/components/dualAxisSortableList';
import { AddResourceModal } from '@/components/educationResources/addResource/addResourceModal';
import { ArticleSkeletonCard } from '@/components/educationResources/articleSection/articleSkeletonCard';
import { ArticleView } from '@/components/educationResources/articleSection/articleView';
import { EmptyView } from '@/components/educationResources/emptyScreen';
import { FaqsSectionSkeleton } from '@/components/educationResources/faqsSection/faqsSkeletonCard';
import { GuidesSkeletonCard } from '@/components/educationResources/guidesSection/guidesSkeletonCard';
import { GuideView } from '@/components/educationResources/guidesSection/guidesView';
import Tags from '@/components/educationResources/tags';
import { SearchField } from '@/components/searchField';
import { Tabs } from '@/components/tabs';
import { EduResourceStateModel } from '@/lib/models/eduResourceStateModel';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { ITabsData } from '@/lib/models/tabs';
import {
  fetchResourceListingData,
  onResetUpdateState,
  setCurrentTab,
  setSearchVal,
} from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { StoreType } from '@/lib/redux/store';
import { EduResourceTypes } from '@/utils/enums';
import { hasPermissions } from '@/utils/helpers';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { SyntheticEvent, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const EducationResources = () => {
  const t = useTranslations();
  const dispatch = useDispatch();

  const [showEmptyScreen, setShowEmptyScreen] = useState<boolean>(false);
  const [addResourcePermission, setAddResourcePermission] =
    useState<boolean>(false);

  const searchParams = useSearchParams();
  const isArchived = searchParams.get('is_archived') === 'true';

  const {
    currentTab,
    selectedTags,
    resourceListingData,
    isLoading,
    searchVal,
    isArchivedDone,
    isUnarchivedDone,
    isDeleteDone,
    isResourceCreated,
  } = useSelector<StoreType, EduResourceStateModel>(
    (state) => state.eduResourcesReducer,
  );

  useEffect(() => {
    onCallApi();
  }, [currentTab, selectedTags, isArchived, searchVal]);

  useEffect(() => {
    if (isArchivedDone || isUnarchivedDone || isDeleteDone) {
      onCallApi();
    }
  }, [isArchivedDone, isUnarchivedDone, isDeleteDone]);

  useEffect(() => {
    if (isResourceCreated) {
      modalRef.current?.onCloseModal();
      onCallApi();
    }
  }, [isResourceCreated]);

  useEffect(() => {
    if (
      !isLoading &&
      !isArchived &&
      selectedTags.length === 0 &&
      resourceListingData.length === 0 &&
      searchVal === ''
    ) {
      setShowEmptyScreen(true);
    } else {
      setShowEmptyScreen(false);
    }
  }, [isLoading, resourceListingData, selectedTags]);

  const router = useRouter();
  const modalRef = useRef<ModalRefProps>();

  const onCallApi = () => {
    dispatch(
      fetchResourceListingData({
        variables: {
          currentTab,
          tags: selectedTags,
          isArchived,
          search: searchVal,
        },
      }),
    );
    dispatch(onResetUpdateState());
  };

  const navigationArchivedView = () => {
    const params = new URLSearchParams(searchParams);
    params.set('is_archived', 'true');
    router.push(`/en/clinic/1/education-resources?${params.toString()}`);
  };

  const defaultTabData: Array<ITabsData> = [
    {
      label: `${t('preOp')}`,
      value: EduResourceTypes.preOp,
    },
    {
      label: `${t('postOp')}`,
      value: EduResourceTypes.postOp,
    },
    {
      label: `${t('guides')}`,
      value: EduResourceTypes.guides,
    },
    {
      label: `${t('faqs')}`,
      value: EduResourceTypes.faqs,
    },
  ];

  const handleTabChange: <T>(
    _: SyntheticEvent,
    tabName: EduResourceTypes,
  ) => void = (
    _: SyntheticEvent<Element, Event>,
    tabName: EduResourceTypes,
  ) => {
    dispatch(setCurrentTab(tabName));
  };

  const renderContent = () => {
    if (isLoading) {
      switch (currentTab) {
        case EduResourceTypes.guides:
          return (
            <div className='grid gap-6 grid-cols-1 mx:grid-cols-3 sm:grid-cols-2'>
              {Array.from({ length: 9 }).map((_, index) => (
                <GuidesSkeletonCard key={index} />
              ))}
            </div>
          );
        case EduResourceTypes.faqs:
          return (
            <div className='grid gap-6 grid-cols-1 sm:grid-cols-2'>
              {Array.from({ length: 8 }).map((_, index) => (
                <FaqsSectionSkeleton key={index} />
              ))}
            </div>
          );
        case EduResourceTypes.preOp:
        case EduResourceTypes.postOp:
        default:
          return (
            <div className='grid gap-6 grid-cols-1 mx:grid-cols-3 sm:grid-cols-2'>
              {Array.from({ length: 9 }).map((_, index) => (
                <ArticleSkeletonCard key={index} />
              ))}
            </div>
          );
      }
    } else if (showEmptyScreen) {
      return (
        <EmptyView
          currentTab={currentTab}
          onAddResource={() => {
            modalRef.current?.onOpenModal();
          }}
        />
      );
    }
    switch (currentTab) {
      case EduResourceTypes.guides:
        return <GuideView resourceListingData={resourceListingData} />;
      case EduResourceTypes.faqs:
        return <DualAxisSortableList item={resourceListingData} />;
      case EduResourceTypes.preOp:
      case EduResourceTypes.postOp:
      default:
        return <ArticleView resourceListingData={resourceListingData} />;
    }
  };

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  useEffect(() => {
    if (
      hasPermissions(userData?.role, 'addArticleER', rolesConfig) ||
      hasPermissions(userData?.role, 'addGuideER', rolesConfig) ||
      hasPermissions(userData?.role, 'addFaqER', rolesConfig)
    ) {
      setAddResourcePermission(true);
    } else {
      setAddResourcePermission(false);
    }
  }, [userData, rolesConfig]);

  return (
    <div className='flex flex-col min-h-screen bg-backgroundColor'>
      <CommonHeader
        paddingHorizontal='px-4'
        titleFont='text-xl font-medium'
        title={isArchived ? t('archivedResources') : t('educationResources')}
        hasBack={isArchived}
        onBackClick={() => {
          router.back();
        }}
        height='h-20'
        rightComponent={
          !showEmptyScreen && !isArchived && addResourcePermission ? (
            <div className='flex xs:hidden'>
              <GradientButton
                label={t('addResource')}
                onClick={() => {
                  modalRef.current?.onOpenModal();
                }}
              />
            </div>
          ) : (
            <div />
          )
        }
      />
      <div className='flex flex-col px-4 mt-8 mb-8 pb-20'>
        <div className='flex items-center flex-wrap gap-4 justify-between mb-8'>
          <Tabs
            tabsData={defaultTabData}
            onValueChange={handleTabChange}
            defaultValue={currentTab}
            disabled={isLoading}
            xsWidth={'xs:min-w-20'}
          />
          {!showEmptyScreen && (
            <div className='flex gap-2 items-center'>
              <SearchField
                placeholder={`${t('search')}`}
                className={`rounded-2xl xs:h-10 ${
                  currentTab === EduResourceTypes.preOp ||
                  currentTab === EduResourceTypes.postOp
                    ? ''
                    : 'w-[18rem]'
                }`}
                onChange={debounce((val) => {
                  if (val?.length >= 3 || val?.length === 0) {
                    dispatch(setSearchVal(val));
                  }
                }, 300)}
              />
              {(currentTab === EduResourceTypes.preOp ||
                currentTab === EduResourceTypes.postOp) && <Tags />}
              {!showEmptyScreen && !isArchived ? (
                <GradientButton
                  label={'+'}
                  width='min-w-[40px]'
                  className='sm:hidden h-10 pb-[10px]'
                  text='text-3xl'
                  onClick={() => {
                    modalRef.current?.onOpenModal();
                  }}
                />
              ) : (
                <div />
              )}
            </div>
          )}
        </div>
        {renderContent()}
      </div>
      {!isArchived && (
        <div className='h-[82px] w-full bg-backgroundColor flex py-[15px] sm:pr-[24px] mx:pr-[89px] justify-end fixed bottom-0 xs:justify-center'>
          <ArchivedButton
            navigationArchivedView={navigationArchivedView}
            label='viewArchived'
          />
        </div>
      )}
      <AddResourceModal
        ref={modalRef}
        onCancel={() => modalRef.current?.onCloseModal()}
        selectedTabVal={currentTab}
      />
    </div>
  );
};

export default EducationResources;
