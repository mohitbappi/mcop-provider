import { GridModel } from '@/lib/models/gridView';
import { verticalEllipsesIcon } from '../../../../../public/assets/images';
import {
  PainStatusCell,
  PodCell,
  RecoveryScoreCell,
} from '@/components/teams/cells';
import { appendEllipses, getFirstLettersOfEachWord } from '@/utils/helpers';
import { ProviderRoleTypes, TreatmentStatus } from '@/utils/enums';
import { DUMMY_CLINIC_ID } from '@/utils/constants';

export const getActivePatientGrid: (
  t: any,
  dispatch: any,
  router: any,
) => GridModel = (t: any, dispatch: any, router: any) => {
  return {
    title: (itemData) => {
      return appendEllipses(itemData?.patientName ?? '-', 20);
    },
    subTitle: (itemData) => {
      const subTitle: string = getFirstLettersOfEachWord(itemData?.surgeryType);
      return subTitle ?? '-';
    },
    imageUrl: (itemData) => {
      const trajectoryScore = itemData?.trajectoryScore;
      const lastTrajectoryScore = itemData?.lastTrajectoryScore;
      let ringColor = '';
      if (trajectoryScore > lastTrajectoryScore) {
        ringColor = 'ring-green-200';
      } else if (
        trajectoryScore === lastTrajectoryScore &&
        trajectoryScore !== undefined
      ) {
        ringColor = 'ring-yellow-100';
      } else if (trajectoryScore < lastTrajectoryScore) {
        ringColor = 'ring-red-300';
      }

      return {
        imageUrl: itemData?.profileImage ?? '-',
        decoration: `ring-2 rounded-lg ${ringColor}`,
      };
    },
    actionButtons: (itemData) => [
      {
        icon: verticalEllipsesIcon,
        alt: 'verticalEllipsesIcon',
        options: [
          {
            value: itemData?.patientId,
            label: t('edit'),
            navigateTo: `/en/clinic/1/teams/edit-profile?userId=${itemData?.patientId ?? ''}&providerType=${ProviderRoleTypes.patient.toString()}`,
          },
          {
            label: t('analytics'),
            value: 'analytics',
            navigateTo: `/en/clinic/1/teams/patient-analytics?patient_id=${itemData?.patientId ?? ''}&treatment_key=${itemData?.treatmentKey ?? ''}`,
          },
          {
            label: t('homeIcChat'),
            value: 'chat',
            navigateTo: `/en/clinic/${DUMMY_CLINIC_ID}/communication?patient_id=${itemData?.patientId}`,
          },
        ],
        onClick: (e) => {
          e.stopPropagation();
        },
      },
    ],
    firstCol: (itemData) => [
      {
        label: t('recoveryScore'),
        field: (
          <RecoveryScoreCell
            trajectoryScore={itemData?.trajectoryScore}
            lastTrajectoryScore={itemData?.lastTrajectoryScore}
          />
        ),
      },
      {
        label: t('assignedTo'),
        field: (
          <span className='font-exo2 text-base font-normal text-textPrimary-100'>
            {appendEllipses(itemData?.physicianName ?? '', 13) ?? '-'}
          </span>
        ),
      },
    ],
    secondCol: (itemData) => [
      {
        label: t('painStatus'),
        field: (
          <PainStatusCell
            painAvg={itemData?.painAvg}
            t={t}
          />
        ),
      },
      {
        label: t('pod'),
        field: (
          <PodCell
            pod={itemData?.pod}
            showCancelled={
              itemData?.treatmentStatus === TreatmentStatus.cancelled
            }
            width={95}
            textSize='text-xs'
          />
        ),
      },
    ],
  };
};
