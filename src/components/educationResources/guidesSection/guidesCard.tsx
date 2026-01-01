import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  articleOptions,
  getResourceUrl,
  formatDuration,
} from '@/utils/eduResourcesUtils';
import {
  alertRed,
  infoIcon,
  verticalEllipsesIcon,
} from '../../../../public/assets/images';
import { ActionButtonsGroup } from '@/components/actionButtonsGroup';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { ConfirmationModal } from '@/components/teams/editProfile';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { VideoModal } from './videoModal';
import {
  EduResourceStateModel,
  ResourceListingData,
} from '@/lib/models/eduResourceStateModel';
import { appendEllipses, getDateFormattedFromString } from '@/utils/helpers';
import { onManageResources } from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { EduResourceActions, EduResourceTypes } from '@/utils/enums';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { AddResourceModal } from '../addResource/addResourceModal';
import { DEFAULT_THUMBNAIL } from '@/utils/constants';

export const GuidesCard = (props: ResourceListingData) => {
  const {
    id,
    author,
    date,
    title,
    url: videoUrl,
    thumbnail,
    showActionButton,
  } = props || {};
  const t = useTranslations();
  const dispatch = useDispatch();
  const modalRef = useRef<ModalRefProps>();
  const editModalRef = useRef<ModalRefProps>();
  const moveToArchiveModalRef = useRef<ModalRefProps>(null);
  const deleteModalRef = useRef<ModalRefProps>(null);
  const moveToUnarchiveModalRef = useRef<ModalRefProps>(null);
  const { isArchivedDone, isUnarchivedDone, isDeleteDone, updateLoading } =
    useSelector<StoreType, EduResourceStateModel>(
      (state) => state.eduResourcesReducer,
    );
  const searchParams = useSearchParams();
  const isArchived = searchParams.get('is_archived') === 'true';
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [duration, setDuration] = useState(0);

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

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      const handleLoadedMetadata = () => {
        setDuration(video.duration);
      };

      video.addEventListener('loadedmetadata', handleLoadedMetadata);

      return () => {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      };
    }
  }, [videoUrl]);

  const handleImageClick = () => {
    modalRef.current?.onOpenModal();
  };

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
          editModalRef.current?.onOpenModal();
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

  return (
    <>
      <div
        className='relative flex flex-col w-full mx:flex-row h-auto mx:h-[15rem] cursor-pointer py-4 pl-4 pr-4 bg-white border border-solid border-borderColor rounded-2xl'
        onClick={() => handleImageClick()}
      >
        {showActionButton && (
          <div className='absolute top-4 right-4'>
            <ActionButtonsGroup
              elements={actionButtons()}
              className='space-x-4'
            />
          </div>
        )}
        <div
          className='flex items-center justify-center overflow-hidden mb-4 mx:mb-0 w-full mx:w-[35%]'
          onClick={() => handleImageClick()}
        >
          <ProfileImageContainer
            width={174}
            height={174}
            imageType='default'
            imageUrl={getResourceUrl(thumbnail || DEFAULT_THUMBNAIL)}
            name=''
            imageAlreadyFetchedFromS3
            rounded='data-card-profile-img'
          />
        </div>
        <div className='flex flex-col sm:ml-3 gap-2 py-4 justify-between overflow-hidden text-ellipsis whitespace-pre-wrap w-full mx:w-[60%]'>
          <div className='flex flex-col gap-2'>
            <div className='flex items-center gap-2'>
              <span className='font-exo2 text-sm font-bold text-textSecondary-100'>
                {`${appendEllipses(author ?? '', 10)}`}
              </span>
              <span>|</span>
              <span className='font-exo2 text-sm font-normal text-textSecondary-100'>
                {getDateFormattedFromString(date ?? '', 'DD MMM YYYY')}
              </span>
            </div>
            <span className='font-exo2 font-semibold text-xl text-textPrimary-100 line-clamp-3'>
              {title}
            </span>
          </div>
          <span className='font-exo2 text-sm font-normal text-textSecondary-100'>
            {`${formatDuration(duration)} min`}
          </span>
        </div>
      </div>
      <ConfirmationModal
        title={t('unarchivingGuide')}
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
            {t('unarchivingGuideMessage')}
          </span>
        </div>
      </ConfirmationModal>
      <ConfirmationModal
        title={t('archivingGuide')}
        ref={moveToArchiveModalRef}
        leftContent={
          <div className='w-[269px]'>
            <span className='font-exo2 text-sm font-normal text-textPrimary-100'>
              {t('archivingGuideNote')}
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
              alt='alertRed'
            />
          </span>
          <span className='font-exo2 text-xl font-medium text-textPrimary-100'>
            {t('archivingGuideMessage')}
          </span>
        </div>
      </ConfirmationModal>
      <ConfirmationModal
        title={t('deletingGuide')}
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
            {t('deletingGuideMessage')}
          </span>
        </div>
      </ConfirmationModal>
      <VideoModal
        title={title}
        videoUrl={getResourceUrl(videoUrl ?? '')}
        ref={modalRef}
      />
      <AddResourceModal
        ref={editModalRef}
        resourceData={props}
        isEdit
        editLabel={t('editGuide')}
        onCancel={() => editModalRef.current?.onCloseModal()}
        selectedTabVal={EduResourceTypes.guides}
      />
      <video
        ref={videoRef}
        src={getResourceUrl(videoUrl ?? '')}
        style={{ display: 'none' }}
      />
    </>
  );
};
