import { ParsedPatientsData } from '@/lib/models/patientsModel';
import { ColumnDef } from '@tanstack/react-table';
import { NameCell } from '@/components/teams/cells';
import {
  homeIcEdit,
  verticalEllipsesIcon,
} from '../../../../../public/assets/images';
import {
  getAge,
  getDateFormattedFromString,
  getFirstLettersOfEachWord,
  hasPermissions,
} from '@/utils/helpers';
import { ColumnSize, ProviderRoleTypes } from '@/utils/enums';
import { ActionButtonsGroup } from '@/components/actionButtonsGroup';
import { ActionButtonsGroupModel } from '@/lib/models/actionButtonsGroup';
import { useRouter } from 'next/navigation';
import { captureClientWidth } from '@/utils/helpers';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { PopupOptionData } from '@/lib/models/popupMenu';

export const columns = (t: any): ColumnDef<ParsedPatientsData>[] => {
  const { isMobile, isTablet } = captureClientWidth();

  const columns: ColumnDef<ParsedPatientsData>[] = [
    {
      id: 'name',
      header: t('name'),
      size: ColumnSize.L,
      enableHiding: false,
      enableSorting: true,
      cell: ({ row }) => {
        const subTitle: string = getFirstLettersOfEachWord(
          row.original?.surgeryType,
        );
        return (
          <NameCell
            title={row.original?.patientName}
            subTitle={subTitle}
            imageType='PATIENT'
            imgUrl={row.original?.profileImage}
          />
        );
      },
    },
    {
      id: 'email',
      header: t('email'),
      minSize: ColumnSize.L,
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
        const age = getAge(row.original?.birthDate ?? '');
        return (
          <div className='xs:text-[12px] xs:text-center'>{age ?? '-'}</div>
        );
      },
    },
    {
      id: 'surgeryDate',
      header: t('surgeryDate'),
      size: ColumnSize.M,
      enableSorting: true,
      cell: ({ row }) => {
        return (
          <div className='xs:text-[12px]'>
            {getDateFormattedFromString(
              row.original?.treatmentStartDate ?? '',
              'DD MMM YYYY',
            )}
          </div>
        );
      },
    },
    {
      id: 'assignedTo',
      header: t('assignedTo'),
      size: ColumnSize.L,
      enableSorting: true,
      cell: ({ row }) => {
        return row.original?.physicianName ?? '-';
      },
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

        const canEditPatient = hasPermissions(
          userData?.role,
          'editPatientProfile',
          rolesConfig,
        );

        if (isTablet || isMobile) {
          actionButtons.push({
            icon: verticalEllipsesIcon,
            alt: 'verticalEllipsesIcon',
            options: [
              canEditPatient && {
                value: row.original?.patientId,
                label: t('edit'),
                navigateTo: `/en/clinic/1/teams/edit-profile?userId=${row.original?.patientId}&providerType=${ProviderRoleTypes.patient.toString()}`,
              },
            ].filter((tab) => tab !== false) as PopupOptionData[],
            onClick: (e) => {
              e.stopPropagation();
            },
          });
        } else {
          actionButtons = [
            {
              icon: homeIcEdit,
              alt: 'homeIcEdit',
              onClick: (e: any) => {
                e.stopPropagation();
                route?.push(
                  `/en/clinic/1/teams/edit-profile?userId=${row.original?.patientId}&providerType=${ProviderRoleTypes.patient.toString()}`,
                );
              },
              disabled: !canEditPatient,
            },
          ]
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
