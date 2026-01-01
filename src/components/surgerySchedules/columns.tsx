import { NameCell } from '@/components/teams/cells/nameCell';
import { ActionButtonsGroupModel } from '@/lib/models/actionButtonsGroup';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { PopupOptionData } from '@/lib/models/popupMenu';
import { SurgerySchedulesStateModel } from '@/lib/models/surgerySchedulesStateModel';
import { StoreType } from '@/lib/redux/store';
import { onUpdateTreatment } from '@/lib/redux/surgerySchedules/surgerySchedulesSlice';
import { DATE_FORMAT } from '@/utils/constants';
import {
  ColumnSize,
  SurgeryScheduleState,
  TreatmentStatus,
} from '@/utils/enums';
import {
  capitalizeFirstLetter,
  capitalizeFirstLetterOfEachWord,
  getDateFormattedFromString,
  getFirstLettersOfEachWord,
} from '@/utils/helpers';
import { ColumnDef } from '@tanstack/react-table';
import dayjs from 'dayjs';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  alertBg,
  calendarWithBg,
  rightArrow,
  verticalEllipsesGrey,
  verticalEllipsesIcon,
} from '../../../public/assets/images';
import { ActionButtonsGroup } from '../actionButtonsGroup';
import { DatePicker } from '../datePicker';
import { ModalComponent } from '../modal';
import { ConfirmationModal } from '../teams/editProfile';
import { StatusSelector } from './statusSelector';

export const SurgerySchedulesColumns = (
  t: any,
  selectedStatus: SurgeryScheduleState,
): ColumnDef<any>[] => {
  const isPending = selectedStatus === SurgeryScheduleState.pending;
  const currentDate = dayjs().startOf('day');

  return [
    {
      id: 'patient_name',
      header: t('name'),
      enableSorting: true,
      size: ColumnSize.M,
      enableHiding: false,
      cell: ({ row }) => {
        const name: string = row.original?.patientName;

        return (
          <NameCell
            title={name}
            subTitle={
              getFirstLettersOfEachWord(row.original?.surgeryType) ?? '-'
            }
            imgUrl={row.original?.profileImage}
          />
        );
      },
    },
    {
      id: 'physician_name',
      accessorKey: 'assignedTo',
      header: t('assignedTo'),
      size: ColumnSize.M,
      enableSorting: true,
    },
    {
      id: 'surgery_date',
      header: t('surgeryDate'),
      enableSorting: isPending,
      size: ColumnSize.M,
      cell: ({ row }) => {
        return `${getDateFormattedFromString(row.original?.surgeryDate, DATE_FORMAT)}`;
      },
    },
    {
      id: 'treatment_status',
      header: t('status'),
      enableSorting: true,
      size: ColumnSize.M,
      cell: ({ row }) => {
        const approveModalRef = useRef<ModalRefProps>(null);
        const dispatch = useDispatch();
        const { updateLoading } = useSelector<
          StoreType,
          SurgerySchedulesStateModel
        >((state) => state.surgerySchedulesReducer);

        const formattedSurgeryDate = dayjs(row.original?.surgeryDate * 1000);
        const isOverdue = formattedSurgeryDate.isBefore(currentDate);
        const patientName = capitalizeFirstLetterOfEachWord(
          row.original?.patientName,
        );
        const surgeryDate = getDateFormattedFromString(
          row.original?.surgeryDate,
          DATE_FORMAT,
        );

        const statusPending =
          row.original.status === null ||
          row.original.status === TreatmentStatus.pending;

        return (
          <>
            {statusPending ? (
              <StatusSelector
                options={[
                  {
                    value: TreatmentStatus.approved,
                    label: t('approve'),
                  },
                ]}
                selectedStatus={TreatmentStatus.cancelled}
                setSelectedStatus={() => approveModalRef.current?.onOpenModal()}
                title={t('pending')}
                paddingHorizontal='px-4'
              />
            ) : (
              `${capitalizeFirstLetter(row.original?.status)}`
            )}
            <ConfirmationModal
              title={
                isOverdue
                  ? t('confirmOverdueSurgeryDate')
                  : t('confirmSurgeryDate')
              }
              ref={approveModalRef}
              primaryButtonColor='bg-gradient-to-r from-blue-200 to-blue-100'
              primaryButtonProps={{
                label: t('confirm'),
                variant: 'contained',
                onClick: () => {
                  dispatch(
                    onUpdateTreatment({
                      treatmentKey: row.original?.treatmentKey,
                      status: TreatmentStatus.approved,
                      patientName: row.original?.patientName,
                    }),
                  );
                },
              }}
              secondaryButtonProps={{
                label: t('cancel'),
                variant: 'outlined',
                onClick: () => {
                  approveModalRef.current?.onCloseModal();
                },
              }}
              primaryButtonLoading={updateLoading}
            >
              <div className='flex items-center space-x-6'>
                <span>
                  <Image
                    src={calendarWithBg}
                    alt='calendarWithBg'
                  />
                </span>
                <span className='text-xl font-medium text-textPrimary-100/70 whitespace-pre-line'>
                  {`${t('youAboutConfirm')} `}
                  <span className='text-textPrimary-100'>
                    {`${patientName}'s `}
                  </span>
                  {isOverdue
                    ? t('overdueSurgeryDate')
                    : t('surgeryDate').toLowerCase()}
                  <span className='text-textPrimary-100'>
                    {isOverdue
                      ? ` of ${surgeryDate}. `
                      : ` on ${surgeryDate}. `}
                  </span>
                  {t('areYouSure')}
                </span>
              </div>
            </ConfirmationModal>
          </>
        );
      },
    },
    {
      id: 'actions',
      header: t('actions'),
      size: ColumnSize.M,
      cell: ({ row }) => {
        let actionButtons: Array<ActionButtonsGroupModel> = [];
        const rescheduleModalRef = useRef<ModalRefProps>(null);
        const cancelModalRef = useRef<ModalRefProps>(null);
        const dispatch = useDispatch();
        const { updateLoading } = useSelector<
          StoreType,
          SurgerySchedulesStateModel
        >((state) => state.surgerySchedulesReducer);
        const [selectedDate, setSelectedDate] = useState<number>(0);

        const previousDate = dayjs(row.original?.surgeryDate * 1000);

        const status = row.original?.status;
        const patientName = capitalizeFirstLetterOfEachWord(
          row.original?.patientName,
        );
        const surgeryDate = getDateFormattedFromString(
          row.original?.surgeryDate,
          DATE_FORMAT,
        );

        actionButtons = [
          {
            icon: verticalEllipsesGrey,
            alt: 'verticalEllipsesIcon',
            options: [
              {
                value: row.original?.treatmentKey,
                label:
                  status === null ||
                  status === TreatmentStatus.pending ||
                  status === TreatmentStatus.approved
                    ? t('reschedule')
                    : t('schedule'),
                onClick: (e: any) => {
                  if (e) e.stopPropagation();
                  rescheduleModalRef.current?.onOpenModal();
                },
              },
              (status === null ||
                status === TreatmentStatus.pending ||
                status === TreatmentStatus.approved) && {
                value: row.original?.treatmentKey,
                label: t('cancel'),
                onClick: (e: any) => {
                  if (e) e.stopPropagation();
                  cancelModalRef.current?.onOpenModal();
                },
              },
            ].filter((tab) => tab !== false) as PopupOptionData[],
            onClick: (e: any) => {
              e.stopPropagation();
            },
          },
        ];

        return (
          <>
            <ActionButtonsGroup elements={actionButtons} />
            <ConfirmationModal
              title={t('cancelSurgery')}
              ref={cancelModalRef}
              primaryButtonProps={{
                label: t('confirm'),
                variant: 'contained',
                onClick: () => {
                  dispatch(
                    onUpdateTreatment({
                      treatmentKey: row.original?.treatmentKey,
                      status: TreatmentStatus.cancelled,
                      patientName: row.original?.patientName,
                    }),
                  );
                },
              }}
              secondaryButtonProps={{
                label: t('cancel'),
                variant: 'outlined',
                onClick: () => {
                  cancelModalRef.current?.onCloseModal();
                },
              }}
              primaryButtonLoading={updateLoading}
            >
              <div className='flex items-center space-x-6'>
                <span>
                  <Image
                    src={alertBg}
                    alt='alertBg'
                  />
                </span>
                <span className='font-exo2 text-xl font-medium text-textPrimary-100'>
                  {`${t('youAreAboutToCancel')} ${patientName}'s ${t('surgeryScheduledFor')} ${surgeryDate}. ${t('areYouSure')}`}
                </span>
              </div>
            </ConfirmationModal>

            <ModalComponent
              ref={rescheduleModalRef}
              title={
                status === TreatmentStatus.cancelled
                  ? t('scheduleSurgeryDate')
                  : t('rescheduleSurgeryDate')
              }
              height={'h-[368px]'}
              width='mx:w-[766px]'
              primaryButtonLabel={t('confirm')}
              primaryButtonWidth='w-[144px] xs:w-full'
              primaryButtonHeight='h-10'
              secondaryButtonLabel={t('cancel')}
              secondaryButtonHeight='h-10'
              secondaryButtonWidth='w-[144px] xs:w-full'
              primaryButtonLoading={updateLoading}
              disabledPrimaryButton={
                !selectedDate || dayjs(selectedDate * 1000).isSame(previousDate)
              }
              onPressedPrimaryButton={() => {
                dispatch(
                  onUpdateTreatment({
                    treatmentKey: row.original?.treatmentKey,
                    status: TreatmentStatus.pending,
                    surgeryDate: selectedDate,
                    patientName: row.original?.patientName,
                    pendingType:
                      status === TreatmentStatus.cancelled
                        ? 'schedule'
                        : 'reschedule',
                  }),
                );
              }}
              onPressedSecondaryButton={() => {
                rescheduleModalRef.current?.onCloseModal();
              }}
              horizontalPadding='px-8'
              verticalPadding='py-9'
              bottomChild={
                status === TreatmentStatus.cancelled && (
                  <span className='font-normal text-textPrimary-100 text-sm'>
                    {`${t('note')}: ${t('onceDateChangesApprovedOnNewDate')}`}
                  </span>
                )
              }
            >
              <div className='flex flex-col'>
                <span className='text-textPrimary-100/60 font-medium text-[18px]'>
                  {status === TreatmentStatus.cancelled
                    ? t('selectDateYouSchedule')
                    : `${t('selectDateWishReschedule')} ${getFirstLettersOfEachWord(row.original?.surgeryType)} for`}
                  <span className='text-textPrimary-100'>
                    {status === TreatmentStatus.cancelled
                      ? ` ${t('cancelledThrSurgery')} ${getFirstLettersOfEachWord(row.original?.surgeryType)} surgery for ${row.original?.patientName}`
                      : ` ${row.original?.patientName}`}
                  </span>
                </span>
                <div className='mt-5 flex items-center justify-between xs:flex-col xs:items-start xs:justify-start xs:w-full'>
                  <DatePicker
                    label={
                      status === TreatmentStatus.cancelled
                        ? t('lastScheduledDateSurgery')
                        : t('currentDateSurgery')
                    }
                    width='w-[302px] xs:w-[calc(100vw-32px)]'
                    rounded='rounded-lg'
                    onChangeDate={() => {}}
                    defaultValue={dayjs(row.original?.surgeryDate * 1000)}
                    disabled
                  />
                  <Image
                    alt='arrow'
                    src={rightArrow}
                    className='transform xs:rotate-90 rotate-0 xs:my-4 xs:self-center xs:flex'
                  />
                  <DatePicker
                    label={
                      status === TreatmentStatus.cancelled
                        ? t('newDateSurgery')
                        : t('revisedDateSurgery')
                    }
                    width='w-[302px] xs:w-[calc(100vw-32px)]'
                    rounded='rounded-lg'
                    onChangeDate={(date) =>
                      setSelectedDate(
                        parseInt((dayjs(date).valueOf() / 1000).toString()),
                      )
                    }
                    defaultValue={dayjs(row.original?.surgeryDate * 1000)}
                    maxDate={dayjs().add(12, 'month')}
                  />
                </div>
              </div>
            </ModalComponent>
          </>
        );
      },
    },
  ];
};
