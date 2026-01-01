import { ParsedProvidersData } from '@/lib/models/providersModel';
import { ColumnDef } from '@tanstack/react-table';
import { NameCell } from '@/components/teams/cells/nameCell';
import { verticalEllipsesIcon } from '../../../../public/assets/images';
import { appendEllipses, hasPermissions } from '@/utils/helpers';
import { UserTypeCell } from '@/components/teams/cells';
import { ColumnSize, ProviderRoleTypes } from '@/utils/enums';
import { useTranslations } from 'next-intl';
import { ActionButtonsGroup } from '@/components/actionButtonsGroup';
import { ActionButtonsGroupModel } from '@/lib/models/actionButtonsGroup';
import dayjs from 'dayjs';
import { DATE_FORMAT } from '@/utils/constants';
import { PopupOptionData } from '@/lib/models/popupMenu';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';

export const columns = (
  t: typeof useTranslations,
): ColumnDef<ParsedProvidersData>[] => {
  return [
    {
      id: 'name',
      header: t('name'),
      enableSorting: true,
      size: ColumnSize.XL,
      enableHiding: false,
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
      enableSorting: true,
      size: ColumnSize.L,
      cell: ({ row }) => {
        return appendEllipses(row.original?.email ?? '');
      },
    },
    {
      id: 'role',
      accessorKey: 'role',
      header: 'Role',
      size: ColumnSize.S,
    },
    {
      id: 'userType',
      header: t('userType'),
      enableSorting: true,
      size: ColumnSize.M,
      cell: ({ row }) => (
        <UserTypeCell isSubstitute={row.original?.isSubstitute} />
      ),
    },
    {
      id: 'addedBy',
      header: t('addedBy'),
      size: ColumnSize.M,
      cell: ({ row }) => {
        return row.original.addedBy || <span className='ml-5'>-</span>;
      },
    },
    {
      id: 'joinedOn',
      header: t('joinedOn'),
      enableSorting: true,
      size: ColumnSize.M,
      cell: ({ row }) => {
        return dayjs(row.original.createdAt).format(DATE_FORMAT);
      },
    },
    // TODO: Will use it later once lastSeen is Implemeneted
    // {
    //   id: 'lastSeen',
    //   header: t('lastSeen'),
    //   enableSorting: true,
    //   size: ColumnSize.M,
    //   cell: ({ row }) => {
    //     return row.original.lastSeen || <span className='ml-5'>-</span>;
    //   },
    // },
    {
      id: 'action',
      header: t('actions'),
      cell: ({ row }) => {
        const { userData, rolesConfig } = useSelector<
          StoreType,
          GlobalStateModel
        >((state) => state.globalReducer);

        const actionButtons: Array<ActionButtonsGroupModel> = [
          {
            icon: verticalEllipsesIcon,
            alt: 'verticalEllipsesIcon',
            options: [
              // TODO: Will use this later onces logs are implemented
              // {
              //   label: t('viewLogs').toString(),
              //   value: row.original.providerId || '',
              //   navigateTo: `/en/clinic/1/roles-permissions?userId=${row.original.providerId}&role=${row.original.role?.toUpperCase()}&modal=viewLogs`,
              // },
              hasPermissions(
                userData?.role,
                'editAdminProfile',
                rolesConfig,
              ) && {
                label: t('editProfile').toString(),
                value: row.original.providerId || '',
                navigateTo: `/en/clinic/1/teams/edit-profile?userId=${row.original.providerId}&providerType=${row.original.isSubstitute ? ProviderRoleTypes.substitute.toString() : row.original.role?.toUpperCase()}`,
              },
              hasPermissions(
                userData?.role,
                `editAdminProfile`,
                rolesConfig,
              ) && {
                label: t('changeRole').toString(),
                value: row.original.providerId || '',
                navigateTo: `/en/clinic/1/roles-permissions?userId=${row.original.providerId}&role=${row.original.isSubstitute ? ProviderRoleTypes.substitute.toString() : row.original.role?.toUpperCase()}&modal=changeRole`,
              },
            ].filter((tab) => tab !== false) as PopupOptionData[],
            onClick: (e) => {
              e.stopPropagation();
            },
          },
        ];

        return <ActionButtonsGroup elements={actionButtons} />;
      },
    },
  ];
};
