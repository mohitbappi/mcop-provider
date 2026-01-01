import { GridModel } from '@/lib/models/gridView';
import { verticalEllipsesIcon } from '../../../../../public/assets/images';
import { UserTypeCell } from '@/components/teams/cells';
import { appendEllipses } from '@/utils/helpers';
import { ProviderRoleTypes } from '@/utils/enums';

export const getActivePhysiciansGrid: (t: any) => GridModel = (t: any) => {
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
            navigateTo: `/en/clinic/1/teams/edit-profile?userId=${itemData?.providerId ?? ''}&providerType=${itemData?.isSubstitute ? ProviderRoleTypes.substitute.toString() : ProviderRoleTypes.physician.toString()}`,
          },
        ],
        onClick: (e) => {
          e.stopPropagation();
        },
      },
    ],
    firstCol: (itemData) => [
      {
        label: t('patientsAssigned'),
        field: (
          <span className='font-exo2 text-base font-normal text-textPrimary-100'>
            {itemData?.patientAssigned}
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
    secondCol: (itemData) => [
      {
        label: t('subordinates'),
        field: (
          <span className='font-exo2 text-base font-normal text-textPrimary-100'>
            {itemData?.providerAssigned}
          </span>
        ),
      },
      {
        label: t('userType'),
        field: <UserTypeCell isSubstitute={itemData?.isSubstitute} />,
      },
    ],
  };
};
