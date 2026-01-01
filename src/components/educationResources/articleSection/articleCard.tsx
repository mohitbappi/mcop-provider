import React, { useEffect, useRef } from 'react';
import {
  alertRed,
  infoIcon,
  verticalEllipsesIcon,
} from '../../../../public/assets/images';
import { ActionButtonsGroup } from '@/components/actionButtonsGroup';
import { useTranslations } from 'next-intl';
import { articleOptions } from '@/utils/eduResourcesUtils';
import { useRouter, useSearchParams } from 'next/navigation';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { ConfirmationModal } from '@/components/teams/editProfile';
import Image from 'next/image';
import {
  EduResourceStateModel,
  ResourceListingData,
} from '@/lib/models/eduResourceStateModel';
import { getDateFormattedFromString } from '@/utils/helpers';
import { EduResourceActions, EduResourceTypes } from '@/utils/enums';
import { onManageResources } from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { AddResourceModal } from '../addResource/addResourceModal';

export const ArticleCard = (props: ResourceListingData) => {
  const { id, author, date, title, content, showActionButton } = props || {};
  const t = useTranslations();
  const router = useRouter();
  const dispatch = useDispatch();
  const { isArchivedDone, isUnarchivedDone, isDeleteDone, updateLoading } =
    useSelector<StoreType, EduResourceStateModel>(
      (state) => state.eduResourcesReducer,
    );
  const searchParams = useSearchParams();
  const isArchived = searchParams.get('is_archived') === 'true';
  const moveToArchiveModalRef = useRef<ModalRefProps>(null);
  const moveToUnarchiveModalRef = useRef<ModalRefProps>(null);
  const deleteModalRef = useRef<ModalRefProps>(null);
  const modalRef = useRef<ModalRefProps>();

  useEffect(() => {
    if (isArchivedDone) {
      moveToArchiveModalRef.current?.onCloseModal();
    }
  }, [isArchivedDone]);

  useEffect(() => {
    if (isUnarchivedDone) {
      moveToUnarchiveModalRef.current?.onCloseModal();
    }
  }, [isUnarchivedDone]);

  useEffect(() => {
    if (isDeleteDone) {
      deleteModalRef.current?.onCloseModal();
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

  const handleReadMoreClick = () => {
    router.push(
      `/en/clinic/1/education-resources/resource-detail?id=${id}&is_archived=${isArchived}`,
    );
  };

  return (
    <>
      <div
        className='flex relative h-[222px] cursor-pointer py-4 pl-6 pr-4 bg-white border border-solid border-borderColor rounded-2xl'
        onClick={() => {
          handleReadMoreClick();
        }}
      >
        {showActionButton && <div className='absolute top-4 right-4'>
          <ActionButtonsGroup
            elements={actionButtons()}
            className='space-x-4'
          />
        </div>}
        <div className='flex flex-col justify-between'>
          <div className='flex flex-col'>
            <div className='flex items-center mb-4 space-x-2'>
              <span className='font-exo2 text-sm font-bold text-textSecondary-100'>
                {author}
              </span>
              <span className='font-exo2 text-sm font-bold text-textSecondary-100'>
                |
              </span>
              <span className='font-exo2 text-sm font-normal text-textSecondary-100'>
                {getDateFormattedFromString(date ?? '', 'DD MMM YYYY')}
              </span>
            </div>
            <span className='font-exo2 font-semibold mb-2 text-textPrimary-100 line-clamp-1'>
              {title}
            </span>
            <span className='font-exo2 font-normal text-base text-textPrimary-100 line-clamp-3'>
              {content}
            </span>
          </div>
          <div
            onClick={() => {
              handleReadMoreClick();
            }}
          >
            <span className='font-exo2 font-normal text-base text-blue-100'>
              {t('readMore')}
            </span>
          </div>
        </div>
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
                contentId: id,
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
        primaryButtonProps={{
          label: t('unarchive'),
          variant: 'contained',
          onClick: () => {
            dispatch(
              onManageResources({
                action: EduResourceActions.unarchive,
                contentId: id,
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
        primaryButtonColor='bg-blue-100'
      >
        <div className='flex items-center space-x-6'>
          <span>
            <Image
              src={infoIcon}
              alt='infoIcon'
              width={50}
              height={50}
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
                contentId: id,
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
        resourceData={props}
        isEdit
        editLabel={t('editArticle')}
        onCancel={() => modalRef.current?.onCloseModal()}
        selectedTabVal={EduResourceTypes.article}
      />
    </>
  );
};
