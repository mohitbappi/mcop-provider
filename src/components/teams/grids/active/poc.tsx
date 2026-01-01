import { GridModel } from '@/lib/models/gridView';
import { verticalEllipsesIcon } from '../../../../../public/assets/images';
import { appendEllipses, capitalizeFirstLetter, getAge } from '@/utils/helpers';
import { ProviderRoleTypes } from '@/utils/enums';

export const getActivePocGrid: (t: any) => GridModel = (t: any) => {
  return {
    title: (itemData) => {
      const providersName: string = `${itemData?.firstName} ${itemData?.lastName}`;
      return appendEllipses(providersName);
    },
    subTitle: (itemData) => {
      return itemData?.practice ?? '-';
    },
    imageUrl: (itemData) => {
      return { imageUrl: itemData?.profileImage ?? '-' };
    },
    actionButtons: (itemData) => [
      {
        icon: verticalEllipsesIcon,
        alt: 'verticalEllipsesIcon',
        options: [
          {
            value: itemData?.providerId,
            label: t('edit'),
            navigateTo: `/en/clinic/1/teams/edit-profile?userId=${itemData?.providerId ?? ''}&providerType=${ProviderRoleTypes.poc.toString()}`,
          },
        ],
        onClick: (e) => {
          e.stopPropagation();
        },
      },
    ],
    firstCol: (itemData) => [
      {
        label: t('patientAssigned'),
        field: (
          <span className='font-exo2 text-base font-normal text-textPrimary-100'>
            {itemData?.patientAssigned ?? '-'}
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
      const age = getAge(itemData?.dob ?? '');

      return [
        {
          label: t('gender'),
          field: (
            <span className='font-exo2 text-base font-normal text-textPrimary-100'>
              {capitalizeFirstLetter(itemData?.gender)}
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
