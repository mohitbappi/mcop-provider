import { ColumnDef, Row } from '@tanstack/react-table';
import { NameCell, PodCell } from '@/components/teams/cells';
import {
  analyticsListing,
  unarchive,
  verticalEllipsesIcon,
} from '../../../../../public/assets/images';
import {
  capitalizeFirstLetter,
  getAge,
  getDateFormattedFromString,
  getFirstLettersOfEachWord,
  hasPermissions,
} from '@/utils/helpers';
import { ColumnSize, PatientStatus, TreatmentStatus } from '@/utils/enums';
import { ActionButtonsGroupModel } from '@/lib/models/actionButtonsGroup';
import { ActionButtonsGroup } from '@/components/actionButtonsGroup';
import { ParsedArchivedPatientsData } from '@/lib/models/archivedPatientsModel';
import { onUpdatePatientStatus } from '@/lib/redux/userProfileDetailsSlice/userProfileDetailsSlice';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { captureClientWidth } from '@/utils/helpers';
import { PopupOptionData } from '@/lib/models/popupMenu';

export const columns = (
  t: any,
  dispatch: any,
  router: any,
): ColumnDef<ParsedArchivedPatientsData>[] => {
  const { isMobile, isTablet } = captureClientWidth();
  const actionButtons = (
    row: Row<ParsedArchivedPatientsData>,
  ): Array<ActionButtonsGroupModel> => [
    // TODO: Delete button will be added in future
    // {
    //   icon: deleteIcon,
    //   alt: 'deleteIcon',
    //   onClick: (e) => {
    //     e.stopPropagation();
    //     dispatch(
    //       onUpdatePatientStatus({
    //         patientId: row.original?.patientId ?? '',
    //         status: PatientStatus.deleted,
    //       }),
    //     );
    //   },
    // },
    {
      icon: analyticsListing,
      alt: 'analyticsListing',
      onClick: (e) => {
        e.stopPropagation();

        const patientId = row.original?.patientId ?? '';
        const treatmentKey = row.original?.treatmentKey ?? '';

        router.push(
          `/en/clinic/1/teams/patient-analytics?patient_id=${patientId}&treatment_key=${treatmentKey}`,
        );
      },
    },
    {
      icon: unarchive,
      alt: 'unarchive',
      onClick: (e) => {
        e.stopPropagation();
        dispatch(
          onUpdatePatientStatus({
            patientId: row.original?.patientId ?? '',
            status: PatientStatus.unarchive,
          }),
        );
      },
    },
  ];

  return [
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
            imgUrl={row.original?.profileImage}
          />
        );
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
      id: 'age',
      header: t('age'),
      enableSorting: true,
      size: ColumnSize.S,
      cell: ({ row }) => {
        const age = getAge(row.original?.birthDate ?? '');
        return (
          <div className='xs:text-[12px] xs:text-center'>{age ?? '-'}</div>
        );
      },
    },
    {
      id: 'dob',
      header: t('dob'),
      enableSorting: true,
      size: ColumnSize.S,
      cell: ({ row }) => {
        const dob = getDateFormattedFromString(
          row.original?.birthDate ?? '',
          'MMM DD, YYYY',
        );
        return <div className='xs:text-[12px] xs:text-center'>{dob}</div>;
      },
    },
    {
      id: 'pod',
      header: t('pod'),
      size: ColumnSize.S,
      enableSorting: true,
      cell: ({ row }) => {
        return (
          <PodCell
            pod={row.original?.pod}
            showCancelled={
              row.original?.treatmentStatus === TreatmentStatus.cancelled
            }
            isArchivedView={true}
            width={isMobile ? 30 : 55}
            textSize='xs:text-[12px]'
          />
        );
      },
    },
    {
      id: 'surgeryDate',
      header: isMobile || isTablet ? t('surDate') : t('surgeryDate'),
      size: ColumnSize.S,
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
      id: 'actions',
      cell: ({ row }) => {
        const route = useRouter();
        let actionButtons: Array<ActionButtonsGroupModel> = [];
        const { userData, rolesConfig } = useSelector<
          StoreType,
          GlobalStateModel
        >((state) => state.globalReducer);

        if (isTablet || isMobile) {
          actionButtons = [
            {
              icon: verticalEllipsesIcon,
              alt: 'verticalEllipsesIcon',
              options: [
                hasPermissions(
                  userData?.role,
                  'patientAnalytics',
                  rolesConfig,
                ) && {
                  value: row.original?.patientId,
                  label: t('analytics'),
                  onClick: (e: any) => {
                    e.stopPropagation();

                    const patientId = row.original?.patientId ?? '';
                    const treatmentKey = row.original?.treatmentKey ?? '';

                    router.push(
                      `/en/clinic/1/teams/patient-analytics?patient_id=${patientId}&treatment_key=${treatmentKey}`,
                    );
                  },
                },
                hasPermissions(
                  userData?.role,
                  'editPatientProfile',
                  rolesConfig,
                ) && {
                  value: row.original?.patientId,
                  label: t('unarchive'),
                  onClick: (e: any) => {
                    e.stopPropagation();
                    dispatch(
                      onUpdatePatientStatus({
                        patientId: row.original?.patientId ?? '',
                        status: PatientStatus.unarchive,
                      }),
                    );
                  },
                },
              ].filter((tab) => tab !== false) as PopupOptionData[],
              onClick: (e) => {
                e.stopPropagation();
              },
            },
          ];
        } else {
          actionButtons = [
            hasPermissions(userData?.role, 'patientAnalytics', rolesConfig) && {
              icon: analyticsListing,
              alt: 'analyticsListing',
              onClick: (e: any) => {
                e.stopPropagation();

                const patientId = row.original?.patientId ?? '';
                const treatmentKey = row.original?.treatmentKey ?? '';

                router.push(
                  `/en/clinic/1/teams/patient-analytics?patient_id=${patientId}&treatment_key=${treatmentKey}`,
                );
              },
            },
            hasPermissions(
              userData?.role,
              'editPatientProfile',
              rolesConfig,
            ) && {
              icon: unarchive,
              alt: 'unarchive',
              onClick: (e: any) => {
                e.stopPropagation();
                dispatch(
                  onUpdatePatientStatus({
                    patientId: row.original?.patientId ?? '',
                    status: PatientStatus.unarchive,
                  }),
                );
              },
            },
          ].filter((tab) => tab !== false) as ActionButtonsGroupModel[];
        }

        return (
          <div className='flex items-center justify-end'>
            <ActionButtonsGroup elements={actionButtons} />
          </div>
        );
      },
    },
  ];
};
