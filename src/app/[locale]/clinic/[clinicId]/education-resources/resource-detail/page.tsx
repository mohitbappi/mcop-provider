'use client';

import { CommonHeader } from '@/components/commonHeader';
import { articleOptions, getResourceUrl } from '@/utils/eduResourcesUtils';
import { ActionButtonsGroup } from '@/components/actionButtonsGroup';
import { useTranslations } from 'next-intl';
import {
  alertRed,
  verticalEllipsesIcon,
} from '../../../../../../../public/assets/images';
import { useSearchParams, useRouter } from 'next/navigation';
import PdfViewerNew from '@/components/pdfViewerNew';
import { useEffect, useRef } from 'react';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { ConfirmationModal } from '@/components/teams/editProfile';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import {
  fetchResourceDetails,
  onManageResources,
} from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { EduResourceActions, EduResourceTypes } from '@/utils/enums';
import { EduResourceStateModel } from '@/lib/models/eduResourceStateModel';
import { useDispatch } from 'react-redux';
import { Loader } from '@/components/loader';
import { AddResourceModal } from '@/components/educationResources/addResource/addResourceModal';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { hasPermissions } from '@/utils/helpers';

const ResourceDetail = () => {
  const t = useTranslations();
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const contentId = searchParams.get('id');
  const isArchived = searchParams.get('is_archived') === 'true';

  const {
    isArchivedDone,
    isUnarchivedDone,
    isDeleteDone,
    updateLoading,
    isLoading,
    resourceDetails,
    isResourceCreated,
  } = useSelector<StoreType, EduResourceStateModel>(
    (state) => state.eduResourcesReducer,
  );
  const moveToArchiveModalRef = useRef<ModalRefProps>(null);
  const moveToUnarchiveModalRef = useRef<ModalRefProps>(null);
  const deleteModalRef = useRef<ModalRefProps>(null);
  const { title = '', url = '' } = resourceDetails || {};
  const modalRef = useRef<ModalRefProps>();

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  const hasManagePermissions =
    resourceDetails?.myArticle && resourceDetails?.uploadedBy === userData?.pId
      ? hasPermissions(userData?.role, 'manageOwnER', rolesConfig)
      : hasPermissions(userData?.role, 'manageAllER', rolesConfig);

  useEffect(() => {
    dispatch(fetchResourceDetails(parseInt(contentId ?? '0')));
  }, [contentId]);

  useEffect(() => {
    if (isResourceCreated) {
      modalRef.current?.onCloseModal();
    }
  }, [isResourceCreated]);

  useEffect(() => {
    if (isArchivedDone) {
      moveToArchiveModalRef.current?.onCloseModal();
      router.back();
    }
  }, [isArchivedDone]);

  useEffect(() => {
    if (isUnarchivedDone) {
      moveToUnarchiveModalRef.current?.onCloseModal();
      router.back();
    }
  }, [isUnarchivedDone]);

  useEffect(() => {
    if (isDeleteDone) {
      deleteModalRef.current?.onCloseModal();
      router.back();
    }
  }, [isDeleteDone]);

  const actionButtons = () => [
    {
      icon: verticalEllipsesIcon,
      alt: 'verticalEllipsesIcon',
      onClick: (e: any) => {
        e.stopPropagation();
      },
      options: articleOptions(t, isArchived),
      onClickOption: (val: string) => {
        if (val === 'edit') {
          modalRef.current?.onOpenModal();
        } else if (val === 'archive') {
          moveToArchiveModalRef.current?.onOpenModal();
        } else if (val === 'delete') {
          deleteModalRef.current?.onOpenModal();
        } else if (val === 'unarchive') {
          moveToUnarchiveModalRef.current?.onOpenModal();
        }
      },
    },
  ];

  if (isLoading) {
    return <Loader showOverlay={false} />;
  }
  return (
    <>
      <div className='flex flex-col min-h-screen bg-backgroundColor'>
        <CommonHeader
          paddingHorizontal='px-6'
          titleFont='text-xl font-medium'
          hasBack={true}
          onBackClick={() => {
            router.back();
          }}
          title={title}
          postTitleComponent={
            isArchived ? (
              <div className='px-4 py-[14px] rounded-lg border-[1px] border-solid border-borderColor flex ml-5'>
                <span
                  className='font-medium text-base text-textPrimary-100
            '
                >
                  {t('archived')}
                </span>
              </div>
            ) : (
              <></>
            )
          }
          rightComponent={
            hasManagePermissions ? (
              <ActionButtonsGroup
                elements={actionButtons()}
                className='space-x-4'
              />
            ) : (
              <div></div>
            )
          }
        />
        <PdfViewerNew url={getResourceUrl(url)} />
      </div>
      <ConfirmationModal
        title={t('archivingArticle')}
        ref={moveToArchiveModalRef}
        leftContent={
          <div className='w-[269px]'>
            <span className='font-exo2 text-sm font-normal text-textPrimary-100'>
              {t('archivingArticleNote')}
            </span>
          </div>
        }
        primaryButtonProps={{
          label: t('yes'),
          variant: 'contained',
          onClick: () => {
            dispatch(
              onManageResources({
                action: EduResourceActions.archive,
                contentId: parseInt(contentId ?? '0'),
              }),
            );
          },
        }}
        secondaryButtonProps={{
          label: t('no'),
          variant: 'outlined',
          onClick: () => {
            moveToArchiveModalRef.current?.onCloseModal();
          },
        }}
        primaryButtonLoading={updateLoading}
      >
        <div className='flex items-center space-x-6'>
          <span>
            <Image
              src={alertRed}
              alt=''
            />
          </span>
          <span className='font-exo2 text-xl font-medium text-textPrimary-100'>
            {t('archivingArticleMessage')}
          </span>
        </div>
      </ConfirmationModal>
      <ConfirmationModal
        title={t('unarchivingArticle')}
        ref={moveToUnarchiveModalRef}
        leftContent={
          <div className='w-[269px]'>
            <span className='font-exo2 text-sm font-normal text-textPrimary-100'>
              {t('unarchivingArticleNote')}
            </span>
          </div>
        }
        primaryButtonProps={{
          label: t('yes'),
          variant: 'contained',
          onClick: () => {
            dispatch(
              onManageResources({
                action: EduResourceActions.unarchive,
                contentId: parseInt(contentId ?? '0'),
              }),
            );
          },
        }}
        secondaryButtonProps={{
          label: t('no'),
          variant: 'outlined',
          onClick: () => {
            moveToUnarchiveModalRef.current?.onCloseModal();
          },
        }}
        primaryButtonLoading={updateLoading}
      >
        <div className='flex items-center space-x-6'>
          <span>
            <Image
              src={alertRed}
              alt=''
            />
          </span>
          <span className='font-exo2 text-xl font-medium text-textPrimary-100'>
            {t('unarchivingArticleMessage')}
          </span>
        </div>
      </ConfirmationModal>
      <ConfirmationModal
        title={t('deletingArticle')}
        ref={deleteModalRef}
        primaryButtonProps={{
          label: t('delete'),
          variant: 'contained',
          onClick: async () => {
            dispatch(
              onManageResources({
                action: EduResourceActions.delete,
                contentId: parseInt(contentId ?? '0'),
              }),
            );
          },
        }}
        secondaryButtonProps={{
          label: t('cancel'),
          variant: 'outlined',
          onClick: () => {
            deleteModalRef.current?.onCloseModal();
          },
        }}
        primaryButtonLoading={updateLoading}
      >
        <div className='flex items-center space-x-6'>
          <span>
            <Image
              src={alertRed}
              alt=''
            />
          </span>
          <span className='font-exo2 text-xl font-medium text-textPrimary-100'>
            {t('deletingArticleMessage')}
          </span>
        </div>
      </ConfirmationModal>
      <AddResourceModal
        ref={modalRef}
        resourceData={resourceDetails}
        isEdit
        editLabel={t('editArticle')}
        onCancel={() => modalRef.current?.onCloseModal()}
        selectedTabVal={EduResourceTypes.article}
      />
    </>
  );
};

export default ResourceDetail;
