import { ModalComponent } from '@/components/modal';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { SurgerySchedulesListing } from '@/lib/models/surgerySchedulesStateModel';
import { getFirstLettersOfEachWord } from '@/utils/helpers';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { forwardRef } from 'react';

const surgeryScheduleModal = (
  props: {
    onSnooze: () => void;
    surgerySchedules: SurgerySchedulesListing[];
    surgerySchedulesCount: number;
  },
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const { onSnooze, surgerySchedules, surgerySchedulesCount } = props || {};
  const t = useTranslations();
  const router = useRouter();
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();

  let showCount = 7;
  if (isMobile) showCount = 3;
  if (isTablet) showCount = 8;
  const displayedPatients = surgerySchedules.slice(0, showCount);
  const remainingPatients = surgerySchedulesCount - displayedPatients.length;

  return (
    <ModalComponent
      ref={ref}
      width='xs:w-[400px] sm:w-[612px] mx:w-[827px]'
      height='xs:h-[480px] sm:h-[420px] mx:h-[395px]'
      title={`${t('confirmSurgeryDate')}`}
      primaryButtonLabel={t('reviewNow')}
      secondaryButtonLabel={t('remindIn15Min')}
      primaryButtonWidth='xs:w-1/2 sm:w-1/3 mx:w-1/4'
      secondaryButtonWidth='xs:1/2 sm:w-1/3 mx:w-1/4'
      onPressedSecondaryButton={() => {
        (ref as any)?.current?.onCloseModal();
        onSnooze();
      }}
      onPressedPrimaryButton={() => {
        router.push('/en/clinic/1/surgery-schedules');
      }}
      onClose={() => onSnooze()}
    >
      <div className='flex flex-col'>
        <span className='font-medium text-base mx:text-xl text-textPrimary-100/70'>
          {`${t('confirmSurgeryDateMessage')} ${surgerySchedulesCount} ${t('patientsWhoAreScheduledForSurgeryToday')} `}
        </span>
        <div className='mt-2 grid grid-cols-1 sm:grid-cols-3 mx:grid-cols-4 gap-4'>
          {displayedPatients.map((patient, index) => (
            <div key={index} className='flex items-center'>
              <ProfileImageContainer
                height={40}
                width={40}
                textSize='text-lg'
                rounded='rounded-lg'
                name={patient.patientName}
                imageType='PATIENT'
                imageUrl={patient.profileImage ?? ''}
              />
              <div className='flex flex-col ml-5'>
                <span className='text-base sm:text-lg font-normal text-textPrimary-100 line-clamp-1 w-full sm:w-28'>
                  {patient.patientName}
                </span>
                <span className='text-xs font-normal text-textPrimary-100/60'>
                  {getFirstLettersOfEachWord(patient.surgeryType)}
                </span>
              </div>
            </div>
          ))}
          {remainingPatients > 0 && (
            <div className='flex items-center'>
              <span className='text-lg font-normal text-textPrimary-100'>
                {`+${remainingPatients} ${t('more')}`}
              </span>
            </div>
          )}
        </div>
      </div>
    </ModalComponent>
  );
};

export const SurgeryScheduleModal = forwardRef(surgeryScheduleModal);
