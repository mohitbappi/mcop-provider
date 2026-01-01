import { ParsedProvidersData } from '@/lib/models/providersModel';
import { ColumnDef } from '@tanstack/react-table';
import { NameCell } from '@/components/teams/cells/nameCell';
import { homeIcEdit } from '../../../../../public/assets/images';
import { capitalizeFirstLetter, getAge, hasPermissions } from '@/utils/helpers';
import { UserTypeCell } from '@/components/teams/cells';
import { ColumnSize, ProviderRoleTypes } from '@/utils/enums';
import { useTranslations } from 'next-intl';
import { ActionButtonsGroup } from '@/components/actionButtonsGroup';
import { ActionButtonsGroupModel } from '@/lib/models/actionButtonsGroup';
import { useRouter } from 'next/navigation';
import { captureClientWidth } from '@/utils/helpers';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';

export const columns = (
  t: typeof useTranslations,
): ColumnDef<ParsedProvidersData>[] => {
  const { isMobile } = captureClientWidth();

  const columns: ColumnDef<ParsedProvidersData>[] = [
    {
      id: 'name',
      header: t('name'),
      enableSorting: true,
      size: isMobile ? ColumnSize.M : ColumnSize.L,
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
      size: ColumnSize.S,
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
      enableSorting: true,
      size: ColumnSize.L,
    },
    {
      id: 'age',
      header: t('age'),
      enableSorting: true,
      size: ColumnSize.S,
      cell: ({ row }) => {
        const age = getAge(row.original?.dob ?? '');
        return age ?? '-';
      },
    },
    {
      id: 'gender',
      header: t('gender'),
      enableSorting: true,
      size: isMobile ? ColumnSize.XS : ColumnSize.S,
      cell: ({ row }) => {
        return (
          <div className='xs:text-center xs:text-[12px]'>
            {capitalizeFirstLetter(row.original?.gender)}
          </div>
        );
      },
    },
    {
      id: 'patientAssigned',
      accessorKey: 'patientAssigned',
      header: isMobile ? t('Patients') : t('patientsAssigned'),
      enableSorting: true,
      size: isMobile ? ColumnSize.XS : ColumnSize.XL,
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
      enableSorting: true,
      size: isMobile ? ColumnSize.XS : ColumnSize.M,
      cell: ({ row }) => (
        <UserTypeCell isSubstitute={row.original?.isSubstitute} />
      ),
    },
    {
      id: 'subordinates',
      header: t('subordinates'),
      accessorKey: 'providerAssigned',
      enableSorting: false,
      size: ColumnSize.S,
    },
    {
      id: 'action',
      cell: ({ row }) => {
        const route = useRouter();
        const { userData, rolesConfig } = useSelector<
          StoreType,
          GlobalStateModel
        >((state) => state.globalReducer);

        const canEditProfile =
          hasPermissions(userData?.role, 'editPhysicianProfile', rolesConfig) ||
          userData?.userId === row.original?.providerId;

        const actionButtons: Array<ActionButtonsGroupModel> = [
          {
            icon: homeIcEdit,
            alt: 'homeIcEdit',
            onClick: (e: any) => {
              e.stopPropagation();
              route?.push(
                `/en/clinic/1/teams/edit-profile?userId=${row.original?.providerId}&providerType=${row.original.isSubstitute ? ProviderRoleTypes.substitute.toString() : ProviderRoleTypes.physician.toString()}`,
              );
            },
            disabled: !canEditProfile,
          },
        ];

        return (
          <div className='xs:hidden flex items-center justify-end'>
            <ActionButtonsGroup elements={actionButtons} />
          </div>
        );
      },
    },
  ];
  return columns;
};
