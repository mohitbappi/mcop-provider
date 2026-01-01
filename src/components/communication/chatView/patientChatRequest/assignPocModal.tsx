import { ModalComponent } from '@/components/modal';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { useTranslations } from 'next-intl';
import { forwardRef, useRef, useState } from 'react';
import { SearchField } from '@/components/searchField';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import Image from 'next/image';
import { whiteTick } from '../../../../../public/assets/images';
import { AlertDialog } from '@/components/alertDialog';
import { AssignPocModalProps } from '@/lib/models/assignPocModal';
import { CircularProgress } from '@mui/material';
import { POCsForPhysicianParsedData } from '@/lib/models/pocForPhysicianParserResponseModel';

const assignPOCModal = (
  props: AssignPocModalProps,
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const { pocList, loading, assignedPocId, onSearch, onAssignPOC } =
    props || {};
  const t = useTranslations();
  const [selectedPoc, setSelectedPoc] = useState<POCsForPhysicianParsedData>();
  const dialogRef = useRef<ModalRefProps>();
  const assignedPocList = pocList.filter((e) => e.providerId === assignedPocId);
  const otherPocList = pocList.filter((e) => e.providerId !== assignedPocId);
  const [searchVal, setSearchVal] = useState('');

  const renderPoc = (poc: POCsForPhysicianParsedData, hasOpacity = false) => {
    const { firstName, lastName, profileImage, providerId } = poc || {};
    const selected = selectedPoc?.providerId === providerId;
    const name = `${firstName} ${lastName}`;

    return (
      <div
        className={`flex items-center flex-1 mb-4 relative ${hasOpacity ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
        onClick={() => setSelectedPoc(poc)}
      >
        <ProfileImageContainer
          imageUrl={profileImage}
          name={name}
          height={28}
          width={28}
          textSize='text-xs'
          rounded='rounded-full'
        />
        <span
          className={`ml-4 ${selected ? 'text-blue-100 font-semibold' : 'text-textPrimary-100 font-normal'} font-exo2 text-base`}
        >
          {name}
        </span>
        {selected && (
          <div className='absolute top-0 z-30 bg-blue-100/30 h-7 w-7 rounded-full items-center justify-center flex'>
            <Image
              src={whiteTick}
              alt='whiteTick'
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <ModalComponent
        ref={ref}
        title={t('selectPoc')}
        width='lg:w-[330px]'
        height={'h-[430px]'}
        horizontalPadding='pl-6 pr-9'
        verticalPadding='pt-[18px]'
        primaryButtonLabel={t('assign')}
        secondaryButtonLabel={t('close')}
        primaryButtonWidth='w-[130px]'
        secondaryButtonWidth='w-[130px]'
        secondaryButtonHeight='h-10'
        primaryButtonHeight='h-10'
        onPressedSecondaryButton={() => {
          const refVal = ref as any;
          refVal?.current?.onCloseModal();
        }}
        onPressedPrimaryButton={() =>
          assignedPocId !== selectedPoc?.providerId
            ? dialogRef.current?.onOpenModal()
            : onAssignPOC(selectedPoc)
        }
        disabledPrimaryButton={!selectedPoc}
      >
        {loading && !searchVal ? (
          <div className='h-[230px] flex items-center justify-center mx:w-[249px]'>
            <CircularProgress />
          </div>
        ) : (
          <div className='flex flex-col pb-14'>
            <SearchField
              onChange={(val) => {
                onSearch(val);
                setSearchVal(val);
              }}
              className='w-full h-8 rounded-lg'
              placeholder={`${t('searchByName')}`}
            />
            {assignedPocList.length > 0 ? (
              <div className='flex flex-col mt-4'>
                <span className='font-exo2 font-normal text-textPrimary-100/70 text-sm mb-2'>
                  {t('assignedPoc')}
                </span>
                {assignedPocList.map((poc) => renderPoc(poc))}
              </div>
            ) : (
              <div className='mt-4' />
            )}
            <div className='flex flex-col mb-4'>
              {otherPocList.length > 0 && (
                <span className='font-exo2 font-normal text-textPrimary-100/70 text-sm mb-2'>
                  {t('otherPoc')}
                </span>
              )}
              {otherPocList.map((poc) => renderPoc(poc))}
            </div>
          </div>
        )}
      </ModalComponent>
      <AlertDialog
        ref={dialogRef}
        title={t('changingPoc')}
        desc={`${t('youAreAboutReAssign')} ${`${assignedPocList?.[0]?.firstName} ${assignedPocList?.[0]?.lastName}`} ${t('losingAccessPatientsData')}`}
        alertType='reject'
        onPressedPrimaryButton={() => {
          onAssignPOC(selectedPoc);
          dialogRef.current?.onCloseModal();
        }}
        onPressedSecondaryButton={() => dialogRef.current?.onCloseModal()}
        primaryCtaTitle={t('yes')}
        secondaryCtaTitle={t('no')}
      />
    </>
  );
};

export const AssignPOCModal = forwardRef(assignPOCModal);
