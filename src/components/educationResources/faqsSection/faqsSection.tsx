import React, { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import {
  accordionBlue,
  accordionGrey,
  alertRed,
  archiveGrey,
  deleteIcon,
  homeIcEdit,
  infoIcon,
  swapIcon,
  unarchive,
} from '../../../../public/assets/images';
import { ActionButtonsGroupModel } from '@/lib/models/actionButtonsGroup';
import { ActionButtonsGroup } from '@/components/actionButtonsGroup';
import { useDispatch } from 'react-redux';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { EduResourceStateModel } from '@/lib/models/eduResourceStateModel';
import { ConfirmationModal } from '@/components/teams/editProfile';
import { onManageResources } from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { EduResourceActions, EduResourceTypes } from '@/utils/enums';
import { AddResourceModal } from '../addResource/addResourceModal';
import { useSearchParams } from 'next/navigation';
import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { hasPermissions } from '@/utils/helpers';

interface FaqsSectionProps {
  id: number;
  ind: number;
  title: string;
  content: string;
  isDragging: boolean;
  selectedIndex: number | null;
  setSelectedIndex: (index: number | null) => void;
  isSelected: boolean;
  showActionButtons: boolean;
}

export const FaqsSection: React.FC<FaqsSectionProps> = (props) => {
  const {
    id,
    ind,
    title,
    content,
    isDragging,
    selectedIndex,
    setSelectedIndex,
    isSelected,
    showActionButtons
  } = props || {};
  const t = useTranslations();
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const isArchived = searchParams.get('is_archived') === 'true';
  const moveToArchiveModalRef = useRef<ModalRefProps>(null);
  const deleteModalRef = useRef<ModalRefProps>(null);
  const moveToUnarchiveModalRef = useRef<ModalRefProps>(null);
  const editModalRef = useRef<ModalRefProps>();
  const { isArchivedDone, isUnarchivedDone, isDeleteDone, updateLoading } =
    useSelector<StoreType, EduResourceStateModel>(
      (state) => state.eduResourcesReducer,
    );

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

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

  const actionButtonClass =
    'hover:bg-white/40 border-solid border-transparent hover:border-textSecondary-100/[0.12] border-[1px]';

  const actionButtons: Array<ActionButtonsGroupModel> = [
    {
      icon: homeIcEdit,
      alt: 'homeIcEdit',
      size: 'h-6 w-6',
      className: actionButtonClass,
      onClick: (e) => {
        e.stopPropagation();
        editModalRef.current?.onOpenModal();
      },
      tooltipTitle: t('edit'),
    },
    isArchived
      ? {
          icon: unarchive,
          alt: 'unarchive',
          size: 'h-7 w-7',
          className: actionButtonClass,
          onClick: (e) => {
            e.stopPropagation();
            moveToUnarchiveModalRef.current?.onOpenModal();
          },
          tooltipTitle: t('unarchive'),
        }
      : {
          icon: archiveGrey,
          alt: 'archive',
          size: 'h-10 w-10',
          className: actionButtonClass,
          onClick: (e) => {
            e.stopPropagation();
            moveToArchiveModalRef.current?.onOpenModal();
          },
          tooltipTitle: t('archive'),
        },
    {
      icon: deleteIcon,
      alt: 'deleteIcon',
      size: 'h-6 w-6',
      className: actionButtonClass,
      onClick: (e) => {
        e.stopPropagation();
        deleteModalRef.current?.onOpenModal();
      },
      tooltipTitle: t('delete'),
    },
  ];

  return (
    <>
      <div
        className={`flex flex-col justify-center px-[19px] py-[22px] rounded-[4px] border-solid border-t-0 border-l-0 border-r-0 border-b-[1px] border-secondary-100 shadow-accordionInner ${isSelected ? 'bg-blue-100/10' : 'bg-white'} ${
          isDragging ? 'opacity-50' : 'opacity-100'
        }`}
      >
        <div
          className='relative flex items-center justify-between cursor-pointer group'
          onClick={() => {
            if (selectedIndex !== ind) {
              setSelectedIndex(ind);
            } else {
              setSelectedIndex(null);
            }
          }}
        >
          <div className='flex items-center'>
            <Image
              src={swapIcon}
              alt='swapIcon'
              className={`${isSelected ? 'hidden' : 'mr-6'}`}
            />
            <span
              className={`font-exo2 font-semibold ${isSelected ? 'text-xl' : 'text-base'}  text-textPrimary-100 line-clamp-1 mr-6`}
            >
              {title}
            </span>
          </div>
          <div className='flex items-center justify-end '>
            {(hasPermissions(userData?.role, 'manageAllER', rolesConfig) || showActionButtons) && (
              <ActionButtonsGroup
                elements={actionButtons}
                className={`invisible group-hover:visible mr-10 ${isSelected || isMobile || isTablet ? 'hidden' : 'space-x-8'}`}
              />
            )}
            <Image
              src={isSelected ? accordionBlue : accordionGrey}
              alt='accordion'
              className={`duration-200 ease-linear ${isSelected && 'transform rotate-180 w-10 h-10'}`}
            />
          </div>
        </div>
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${isSelected ? 'max-h-screen' : 'max-h-0'}`}
        >
          <div className='pr-[100px]'>
            <span className='font-exo2 font-normal text-base text-textPrimary-100'>
              {content}
            </span>
          </div>
          {isSelected &&
            (hasPermissions(userData?.role, 'manageAllER', rolesConfig) || showActionButtons) && (
              <ActionButtonsGroup
                elements={actionButtons}
                className='justify-end space-x-8 xs:mb-4'
              />
            )}
        </div>
      </div>
      <ConfirmationModal
        title={t('unarchivingFaq')}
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
            {t('unarchivingFaqMessage')}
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
      <AddResourceModal
        ref={editModalRef}
        resourceData={props}
        isEdit
        editLabel={t('editFaq')}
        onCancel={() => editModalRef.current?.onCloseModal()}
        selectedTabVal={EduResourceTypes.faqs}
      />
    </>
  );
};
