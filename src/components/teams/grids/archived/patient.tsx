import { GridModel } from '@/lib/models/gridView';
import { verticalEllipsesIcon } from '../../../../../public/assets/images';
import {
  appendEllipses,
  getAge,
  getDateFormattedFromString,
  getFirstLettersOfEachWord,
} from '@/utils/helpers';
import { PodCell } from '../../cells';
import { archivedOptions } from '@/utils/teamsManagementUtils';
import { PatientStatus, TreatmentStatus } from '@/utils/enums';
import { onUpdatePatientStatus } from '@/lib/redux/userProfileDetailsSlice/userProfileDetailsSlice';

export const getArchivePatientGrid: (
  t: any,
  dispatch: any,
  router: any,
) => GridModel = (t: any, dispatch: any, router: any) => {
  return {
    title: (itemData) => {
      return itemData?.patientName ?? '-';
    },
    subTitle: (itemData) => {
      const subTitle: string = getFirstLettersOfEachWord(itemData?.surgeryType);
      return subTitle ?? '-';
    },
    imageUrl: (itemData) => {
      return { imageUrl: itemData?.profileImage ?? '-' };
    },
    actionButtons: (itemData) => [
      {
        icon: verticalEllipsesIcon,
        alt: 'verticalEllipsesIcon',
        onClick: (e) => {
          e.stopPropagation();
        },
        options: archivedOptions(t),
        onClickOption: (val) => {
          if (val === 'analytics') {
            const patientId = itemData?.patientId ?? '';
            const treatmentKey = itemData?.treatmentKey ?? '';

            router.push(
              `/en/clinic/1/teams/patient-analytics?patient_id=${patientId}&treatment_key=${treatmentKey}`,
            );
          } else if (val === 'unarchive') {
            dispatch(
              onUpdatePatientStatus({
                patientId: itemData?.patientId ?? '',
                status: PatientStatus.unarchive,
              }),
            );
          } else if (val === 'delete') {
            dispatch(
              onUpdatePatientStatus({
                patientId: itemData?.patientId ?? '',
                status: PatientStatus.deleted,
              }),
            );
          }
        },
      },
    ],
    firstCol: (itemData) => [
      {
        label: t('pod'),
        field: (
          <PodCell
            pod={itemData?.pod}
            isArchivedView={true}
            showCancelled={
              itemData?.treatmentStatus === TreatmentStatus.cancelled
            }
            width={55}
          />
        ),
      },
      {
        label: t('email'),
        field: (
          <span className='font-exo2 text-base font-normal text-textPrimary-100'>
            {appendEllipses(itemData?.email ?? '', 13) ?? '-'}
          </span>
        ),
      },
    ],
    secondCol: (itemData) => {
      const age = getAge(itemData?.birthDate ?? '');

      return [
        {
          label: t('dobDot'),
          field: (
            <span className='font-exo2 text-base font-normal text-textPrimary-100'>
              {getDateFormattedFromString(itemData?.birthDate, 'DD MMM YYYY')}
            </span>
          ),
        },
        {
          label: t('age'),
          field: (
            <span className='font-exo2 text-base font-normal text-textPrimary-100'>
              {age ?? '-'}
            </span>
          ),
        },
      ];
    },
  };
};
