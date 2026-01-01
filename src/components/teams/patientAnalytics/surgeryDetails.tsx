import {
  capitalizeFirstLetter,
  getDateFormattedFromString,
} from '@/utils/helpers';
import { SurgeryDataField } from './surgeryDataField';
import { SurgeryDetailsProps } from '@/lib/models/surgeryDetails';
import { useTranslations } from 'next-intl';
import { TreatmentStatus, Trend } from '@/utils/enums';

export const SurgeryDetails = (props: SurgeryDetailsProps) => {
  const t = useTranslations();
  const {
    pod = 0,
    treatmentStartDate,
    trajectoryScore,
    physicianName,
    surgeryLocation,
    lastTrajectoryScore = 0,
    treatmentStatus,
  } = props || {};

  return (
    <div className='flex flex-col border-solid border-[1px] border-borderColor rounded-lg sm:h-[216px]'>
      <div className='py-4 flex items-center flex-col'>
        <div className='py-4 flex items-center flex-col'>
          <div className='flex pt-[11px] px-4 sm:px-7'>
            <SurgeryDataField
              label={t('pod')}
              value={
                treatmentStatus === TreatmentStatus.cancelled
                  ? t('cancelled')
                  : `${pod ?? '-'} days`
              }
              className='pr-6 sm:pr-10 mx:pr-[56px] border-solid border-[1px] border-t-0 border-l-0 border-b-0  border-borderColor'
            />
            <SurgeryDataField
              label={capitalizeFirstLetter(t('surgeryLocation'))}
              value={surgeryLocation ?? '-'}
              className='px-6 sm:px-[56px] border-solid border-[1px] border-t-0 border-l-0 border-b-0  border-borderColor'
            />
            <SurgeryDataField
              label={capitalizeFirstLetter(t('surgeryDate'))}
              value={getDateFormattedFromString(
                treatmentStartDate ?? '',
                'DD MMM YYYY',
                false,
                true,
              )}
              className='pl-6 sm:pl-[56px] border-none'
            />
          </div>
        </div>
        <div className='flex pb-[11px] px-4 sm:px-7'>
          <SurgeryDataField
            label={capitalizeFirstLetter(t('recoveryScore'))}
            value={trajectoryScore ? `${trajectoryScore}%` : '-'}
            className='pr-6 sm:pr-[56px] border-solid border-[1px] border-t-0 border-l-0 border-b-0 border-borderColor'
            trend={
              trajectoryScore
                ? lastTrajectoryScore < trajectoryScore
                  ? Trend.increase
                  : Trend.decrease
                : undefined
            }
          />
          <SurgeryDataField
            label={capitalizeFirstLetter(t('physicianName'))}
            value={physicianName ?? '-'}
            className='pl-6 sm:pl-[56px] border-none'
          />
        </div>
      </div>
    </div>
  );
};
