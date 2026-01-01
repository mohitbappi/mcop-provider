import { ParsedPatientsData } from '@/lib/models/patientsModel';
import { ColumnDef } from '@tanstack/react-table';
import {
  NameCell,
  PainStatusCell,
  PodCell,
  RecoveryScoreCell,
} from '@/components/teams/cells';
import {
  analyticsListing,
  homeIcChat,
  homeIcEdit,
  verticalEllipsesIcon,
} from '../../../../../public/assets/images';
import { getFirstLettersOfEachWord, hasPermissions } from '@/utils/helpers';
import { ColumnSize, ProviderRoleTypes, TreatmentStatus } from '@/utils/enums';
import { ActionButtonsGroupModel } from '@/lib/models/actionButtonsGroup';
import { ActionButtonsGroup } from '@/components/actionButtonsGroup';
import { useRouter } from 'next/navigation';
import { DUMMY_CLINIC_ID } from '@/utils/constants';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { captureClientWidth } from '@/utils/helpers';
import { PopupOptionData } from '@/lib/models/popupMenu';

export const columns = (
  t: any,
  dispatch: any,
  router: any,
): ColumnDef<ParsedPatientsData>[] => {
  const { isMobile, isTablet,isDesktop } = captureClientWidth();

  const columns: ColumnDef<ParsedPatientsData>[] = [
    {
      id: 'name',
      header: t('name'),
      size: isMobile ? ColumnSize.M : ColumnSize.L,
      enableHiding: false,
      enableSorting: true,
      cell: ({ row }) => {
        const subTitle: string = getFirstLettersOfEachWord(
          row.original?.surgeryType,
        );
        const trajectoryScore = row.original?.trajectoryScore;
        const lastTrajectoryScore = row.original?.lastTrajectoryScore;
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
        return (
          <NameCell
            title={row.original?.patientName}
            subTitle={subTitle}
            imageType='PATIENT'
            imgUrl={row.original?.profileImage}
            profileContainerDecoration={`ring-2 ${ringColor}`}
          />
        );
      },
    },
    {
      id: 'recoveryScore',
      header: isMobile || isTablet ? t('Recovery') : t('recoveryScore'),
      size: isMobile ? ColumnSize.S : ColumnSize.L,
      enableSorting: true,
      cell: ({ row }) => (
        <RecoveryScoreCell
          trajectoryScore={row.original?.trajectoryScore}
          lastTrajectoryScore={row.original?.lastTrajectoryScore}
        />
      ),
    },
    {
      id: 'assignedTo',
      accessorKey: 'physicianName',
      header: isTablet ? t('assigned') : t('assignedTo'),
      size: ColumnSize.L,
      enableSorting: true,
    },
    {
      id: 'pod',
      header: t('pod'),
      size: ColumnSize.L,
      enableSorting: true,
      cell: ({ row }) => {
        return (
          <PodCell
            pod={row.original?.pod}
            width={isMobile || isTablet ? 30 : 196}
            showCancelled={
              row.original?.treatmentStatus === TreatmentStatus.cancelled
            }
            textSize='xs:text-[12px]'
          />
        );
      },
    },
    {
      id: 'painStatus',
      header: isTablet ? t('Pain') : t('painStatus'),
      size: isDesktop ?  ColumnSize.M : ColumnSize.S,
      enableSorting: true,
      cell: ({ row }) => (
        <PainStatusCell
          painAvg={row.original?.painAvg}
          t={t}
        />
      ),
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const route = useRouter();
        const { userData, rolesConfig } = useSelector<
          StoreType,
          GlobalStateModel
        >((state) => state.globalReducer);

        let actionButtons: Array<ActionButtonsGroupModel> = [];

        const canEditPatient = hasPermissions(
          userData?.role,
          'editPatientProfile',
          rolesConfig,
        );

        const canViewPatientAnalytics = hasPermissions(
          userData?.role,
          'patientAnalytics',
          rolesConfig,
        );

        if (isTablet || isMobile) {
          // Tablet-specific vertical ellipsis button with options
          actionButtons = [
            {
              icon: homeIcChat,
              alt: 'homeIcChat',
              onClick: (e) => {
                e.stopPropagation();
                router.push(
                  `/en/clinic/${DUMMY_CLINIC_ID}/communication?patient_id=${row.original.patientId}`,
                );
              },
            },
            {
              icon: verticalEllipsesIcon,
              alt: 'verticalEllipsesIcon',
              options: [
                canEditPatient && {
                  value: row.original?.patientId,
                  label: t('edit'),
                  navigateTo: `/en/clinic/1/teams/edit-profile?userId=${row.original?.patientId}&providerType=${ProviderRoleTypes.patient.toString()}`,
                },
                canViewPatientAnalytics && {
                  label: t('analytics'),
                  value: 'analytics',
                  navigateTo: `/en/clinic/1/teams/patient-analytics?patient_id=${row.original?.patientId}&treatment_key=${row.original?.treatmentKey}`,
                },
              ].filter((tab) => tab !== false) as PopupOptionData[],
              onClick: (e) => {
                e.stopPropagation();
              },
            },
          ];
        } else {
          actionButtons = [
            {
              icon: homeIcChat,
              alt: 'homeIcChat',
              onClick: (e: any) => {
                e.stopPropagation();
                router.push(
                  `/en/clinic/${DUMMY_CLINIC_ID}/communication?patient_id=${row.original.patientId}`,
                );
              },
            },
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
            {
              icon: analyticsListing,
              alt: 'analyticsListing',
              onClick: (e: any) => {
                e.stopPropagation();
                const patientId = row.original?.patientId ?? '';
                const treatmentKey = row.original?.treatmentKey ?? '';

                route?.push(
                  `/en/clinic/1/teams/patient-analytics?patient_id=${patientId}&treatment_key=${treatmentKey}`,
                );
              },
              disabled: !canViewPatientAnalytics,
            },
          ];
        }

        return (
          <div className='flex items-center justify-end'>
            <ActionButtonsGroup elements={actionButtons} />
          </div>
        );
      },
    },
  ];

  return columns;
};
