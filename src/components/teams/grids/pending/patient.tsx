import { GridModel } from '@/lib/models/gridView';
import {
  verticalEllipsesIcon,
} from '../../../../../public/assets/images';
import {
  appendEllipses,
  getAge,
  getDateFormattedFromString,
  getFirstLettersOfEachWord,
} from '@/utils/helpers';
import { ProviderRoleTypes } from '@/utils/enums';

export const getPendingPatientGrid: (t: any) => GridModel = (t: any) => {
  return {
    title: (itemData) => {
      return appendEllipses(itemData?.patientName ?? '-', 20);
    },
    subTitle: (itemData) => {
      const subTitle: string = getFirstLettersOfEachWord(itemData?.surgeryType);
      return subTitle ?? '-';
    },
    imageUrl: (itemData) => {
      return { imageUrl: itemData?.profileImage ?? '-' };
    },
    actionButtons: (itemsData) => [
      {
        icon: verticalEllipsesIcon,
        alt: 'verticalEllipsesIcon',
        options: [
          {
            value: itemsData?.patientId,
            label: t('edit'),
            navigateTo: `/en/clinic/1/teams/edit-profile?userId=${itemsData?.patientId ?? ''}&providerType=${ProviderRoleTypes.patient.toString()}`,
          },
        ],
        onClick: (e) => {
          e.stopPropagation();
        },
      },
    ],
    firstCol: (itemData) => [
      {
        label: t('surgeryDate'),
        field: (
          <span className='font-exo2 text-base font-normal text-textPrimary-100'>
            {getDateFormattedFromString(
              itemData?.treatmentStartDate ?? '',
              'DD MMM YYYY',
            )}
          </span>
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
