import { GridModel } from '@/lib/models/gridView';
import {
  icAlarm,
  verticalEllipsesIcon,
} from '../../../../../public/assets/images';
import { appendEllipses, getAge, parseAWSDateTime } from '@/utils/helpers';
import { ProviderRoleTypes } from '@/utils/enums';
import { inviteProvider } from '@/components/teams/service';

export const getPendingPocGrid: (t: any) => GridModel = (t: any) => {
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
        icon: icAlarm,
        alt: 'icAlarm',
        onClick: async (e) => {
          e.stopPropagation();
          await inviteProvider(itemData?.providerId);
        },
      },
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
        label: t('phoneNumber'),
        field: (
          <span className='font-exo2 text-base font-normal text-textPrimary-100'>
            {itemData?.phoneNumber}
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
          label: t('addedOn'),
          field: (
            <span className='font-exo2 text-base font-normal text-textPrimary-100'>
              {parseAWSDateTime(itemData?.createdAt ?? '') as string}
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
