import { ParsedProvidersData } from '@/lib/models/providersModel';
import { ColumnDef } from '@tanstack/react-table';
import { NameCell } from '@/components/teams/cells/nameCell';
import {
  homeIcEdit,
  icAlarm,
  verticalEllipsesIcon,
} from '../../../../../public/assets/images';
import {
  capitalizeFirstLetter,
  captureClientWidth,
  getAge,
  hasPermissions,
  parseAWSDateTime,
} from '@/utils/helpers';
import { UserTypeCell } from '@/components/teams/cells';
import { ColumnSize, ProviderRoleTypes } from '@/utils/enums';
import { ActionButtonsGroupModel } from '@/lib/models/actionButtonsGroup';
import { ActionButtonsGroup } from '@/components/actionButtonsGroup';
import { useRouter } from 'next/navigation';
import { inviteProvider } from '@/components/teams/service';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { PopupOptionData } from '@/lib/models/popupMenu';

export const columns = (t: any): ColumnDef<ParsedProvidersData>[] => {
  const { isMobile, isTablet } = captureClientWidth();

  const columns: ColumnDef<ParsedProvidersData>[] = [
    {
      id: 'name',
      header: t('name'),
      size: isMobile ? ColumnSize.M : ColumnSize.L,
      enableHiding: false,
      enableSorting: true,
      cell: ({ row }) => {
        const providersName: string = `${row.original?.firstName} ${row.original?.lastName}`;
        return (
          <NameCell
            title={providersName}
            subTitle={row.original?.practice ?? ''}
            imgUrl={row.original?.profileImage}
          />
        );
      },
    },
    {
      id: 'email',
      header: t('email'),
      size: ColumnSize.S,
      enableSorting: true,
      cell: ({ row }) => {
        return (
          <div className='overflow-hidden text-ellipsis whitespace-nowrap max-w-[10rem] sm:max-w-[8rem] xs:max-w-[4rem] md:max-w-[12rem]'>
            {row.original?.email ?? ''}
          </div>
        );
      },
    },
    {
      id: 'phoneNumber',
      accessorKey: 'phoneNumber',
      header: t('phoneNumber'),
      size: ColumnSize.L,
      enableSorting: true,
    },
    {
      id: 'age',
      header: t('age'),
      size: ColumnSize.S,
      enableSorting: true,
      cell: ({ row }) => {
        const age = getAge(row.original?.dob ?? '');
        return age ?? '-';
      },
    },
    {
      id: 'gender',
      header: t('gender'),
      size: isMobile ? ColumnSize.XS : ColumnSize.S,
      enableSorting: true,
      cell: ({ row }) => {
        return (
          <div className='xs:text-center xs:text-[12px]'>
            {capitalizeFirstLetter(row.original?.gender)}
          </div>
        );
      },
    },
    {
      id: 'createdAt',
      header: t('addedOn'),
      size: ColumnSize.M,
      enableSorting: true,
      cell: ({ row }) => {
        return parseAWSDateTime(row.original?.createdAt ?? '');
      },
    },
    {
      id: 'patientAssigned',
      accessorKey: 'patientAssigned',
      header: isMobile ? t('Patients') : t('patientsAssigned'),
      size: isMobile ? ColumnSize.XS : ColumnSize.XL,
      enableSorting: true,
      cell: ({ row }) => {
        return (
          <div className='xs:text-center xs:text-[12px]'>
            {row.original?.patientAssigned}
          </div>
        );
      },
    },
    {
      id: 'userType',
      header: isMobile ? t('Type') : t('userType'),
      size: ColumnSize.S,
      enableSorting: true,
      cell: ({ row }) => (
        <UserTypeCell isSubstitute={row.original.isSubstitute} />
      ),
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const route = useRouter();
        let actionButtons: Array<ActionButtonsGroupModel> = [];

        const { userData, rolesConfig } = useSelector<
          StoreType,
          GlobalStateModel
        >((state) => state.globalReducer);

        const canEditProfile =
          hasPermissions(userData?.role, 'editPhysicianProfile', rolesConfig) ||
          userData?.userId === row.original?.providerId;

        if (isTablet || isMobile) {
          actionButtons.push({
            icon: verticalEllipsesIcon,
            alt: 'verticalEllipsesIcon',
            options: [
              canEditProfile && {
                value: row.original?.providerId ?? '',
                label: t('edit'),
                navigateTo: `/en/clinic/1/teams/edit-profile?userId=${row.original?.providerId}&providerType=${row.original.isSubstitute ? ProviderRoleTypes.substitute.toString() : ProviderRoleTypes.physician.toString()}`,
              },
              {
                value: 'icAlarm',
                label: t('setReminder'),
                navigateTo: ``,
              },
            ].filter((tab) => tab !== false) as PopupOptionData[],
            onClick: async (e) => {
              e.stopPropagation();
              await inviteProvider(row.original?.providerId);
            },
          });
        } else {
          actionButtons = [
            {
              icon: homeIcEdit,
              alt: 'homeIcEdit',
              onClick: (e) => {
                e.stopPropagation();
                route?.push(
                  `/en/clinic/1/teams/edit-profile?userId=${row.original?.providerId}&providerType=${row.original.isSubstitute ? ProviderRoleTypes.substitute.toString() : ProviderRoleTypes.physician.toString()}`,
                );
              },
              disabled: !canEditProfile,
            },
            {
              icon: icAlarm,
              alt: 'icAlarm',
              onClick: async (e) => {
                e.stopPropagation();
                await inviteProvider(row.original?.providerId);
              },
            },
          ];
        }

        return (
          <div className='flex items-center justify-center'>
            <ActionButtonsGroup elements={actionButtons} />
          </div>
        );
      },
    },
  ];

  return columns;
};
