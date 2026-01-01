'use client';
import { DataTable } from '@/components/dataTable';
import { DatePicker } from '@/components/datePicker';
import { Loader } from '@/components/loader';
import { SearchField } from '@/components/searchField';
import { SurgerySchedulesColumns } from '@/components/surgerySchedules/columns';
import { StatusSelector } from '@/components/surgerySchedules/statusSelector';
import { Tabs } from '@/components/tabs';
import { DataTableSort } from '@/lib/models/dataTable';
import { SurgerySchedulesStateModel } from '@/lib/models/surgerySchedulesStateModel';
import { ITabsData } from '@/lib/models/tabs';
import { StoreType } from '@/lib/redux/store';
import {
  fetchSurgerySchedulesListing,
  onHandleSearch,
  onSetSortType,
} from '@/lib/redux/surgerySchedules/surgerySchedulesSlice';
import {
  ProviderRoleTypes,
  SurgeryScheduleState,
  TreatmentStatus,
} from '@/utils/enums';
import {
  capitalizeFirstLetter,
  convertDateStringToEpochSec,
  hasPermissions,
} from '@/utils/helpers';
import { Box, Stack } from '@mui/material';
import { PaginationState } from '@tanstack/react-table';
import dayjs, { Dayjs } from 'dayjs';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Image from 'next/image';
import {
  calendarB,
  warning
} from '../../../../../../public/assets/images';
import {
  useIsMobile,
  useIsSmallDesktop,
  useIsTablet,
} from '@/lib/appHooks/useIsMobile';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { BASIC_DATE_FORMAT } from '@/utils/constants';
import { DatePicker as Picker } from '@mui/x-date-pickers/DatePicker';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { useRouter } from 'next/navigation';

export interface OptionData {
  value: SurgeryScheduleState;
  label: string;
}

const SurgerySchedulesPage = () => {
  const {
    isLoading,
    patients = [],
    searchVal,
    totalCount,
    sortObj,
    updateLoading,
    isStatusUpdated,
  } = useSelector<StoreType, SurgerySchedulesStateModel>(
    (state) => state.surgerySchedulesReducer,
  );
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();
  const { isSmallDesktop } = useIsSmallDesktop();
  const dispatch = useDispatch();
  const [offset, setOffset] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const t = useTranslations();
  const router = useRouter();
  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  useEffect(() => {
    if (!hasPermissions(userData?.role, 'surgerySchedules', rolesConfig)) {
      return router.push('/en/not-found');
    }
  }, [userData, rolesConfig]);
  
  const currentTab = ProviderRoleTypes.patient;
  const [selectedStatus, setSelectedStatus] = useState<
    SurgeryScheduleState | TreatmentStatus
  >(SurgeryScheduleState.current);
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs | null>(dayjs());
  const [openDatePicker, setOpenDatePicker] = useState(false);

  const initialPaginationState: PaginationState = {
    pageIndex: 0,
    pageSize: 10,
  };

  const [pagination, setPagination] = useState<PaginationState>(
    initialPaginationState,
  );

  const onCallApi = () => {
    const variables: any = {
      offset: pagination.pageIndex * pagination.pageSize,
      limit: pagination.pageSize,
      status: selectedStatus as SurgeryScheduleState,
      surgeryDate: selectedDate,
      search: searchVal,
    };

    if (sortObj?.sortType) {
      variables.sortType = sortObj.sortType;
    }

    if (sortObj?.headerId) {
      variables.orderBy = sortObj.headerId;
    }

    dispatch(fetchSurgerySchedulesListing(variables));
  };

  useEffect(() => {
    onCallApi();
  }, [pagination, selectedDate, sortObj.sortType, sortObj.headerId, searchVal]);

  const handleOnSort = (sortObj: DataTableSort) => {
    if (sortObj.headerId !== 'select') {
      dispatch(onSetSortType({ sortObj }));
      if (offset.pageIndex !== 0) {
        setOffset({ ...offset, pageIndex: 0 });
      }
    }
  };

  useEffect(() => {
    if (selectedStatus === SurgeryScheduleState.current) {
      setSelectedDate(dayjs());
    } else if (selectedStatus === SurgeryScheduleState.pending) {
      setSelectedDate(null);
    }
  }, [selectedStatus]);

  useEffect(() => {
    if (isStatusUpdated) {
      onCallApi();
    }
  }, [isStatusUpdated]);

  const statusOptions: Array<OptionData> = [
    {
      value: SurgeryScheduleState.current,
      label: capitalizeFirstLetter(SurgeryScheduleState.current),
    },
    {
      value: SurgeryScheduleState.pending,
      label: capitalizeFirstLetter(SurgeryScheduleState.pending),
    },
  ];

  const tabsData: Array<ITabsData> = [
    {
      label: `${t('patients')} (${totalCount})`,
      value: ProviderRoleTypes.patient,
    },
  ];

  const renderWarningUI = () => {
    if (selectedStatus === SurgeryScheduleState.current) {
      return (
        <div className='flex items-center bg-yellow-300/50 w-fit xs:h-[44px] sm:h-[48px] rounded-lg px-2 py-[11px]'>
          <Image
            src={warning}
            alt='warning'
          />
          <span className='font-normal mx:text-base text-xs text-textPrimary-100 ml-3 mr-7'>
            {t('someDatesArePendingSurgeryApprovals')}
          </span>
          <span
            className='font-semibold mx:text-base text-xs text-blue-100 cursor-pointer'
            onClick={() => setSelectedStatus(SurgeryScheduleState.pending)}
          >
            {t('viewEntries')}
          </span>
        </div>
      );
    } else return <></>;
  };

  return (
    <>
      <Stack className='bg-backgroundColor h-full space-y-6 p-6'>
        <Box className='flex justify-between items-center flex-wrap gap-4'>
          <div className='flex items-center justify-between flex-1'>
            <div className='flex items-center space-x-2 xs:fixed xs:top-4 xs:left-14 xs:z-40'>
              <span className='font-exo2 font-medium text-2xl xs:text-base text-textPrimary-100'>
                {t('surgerySchedules')}
              </span>
              <>
                <span className='font-exo2 font-[350] text-sm xs:text-base text-textPrimary-100 xs:hidden'>
                  ({capitalizeFirstLetter(selectedStatus?.toLowerCase())})
                </span>
                <span className='font-exo2 text-xs font-semibold text-textPrimary-100 sm:hidden'>
                  ({capitalizeFirstLetter(selectedStatus?.charAt(0))})
                </span>
                <div className='xs:mt-[-6px]'>
                  <StatusSelector
                    options={statusOptions}
                    selectedStatus={selectedStatus}
                    setSelectedStatus={(val) => setSelectedStatus(val)}
                  />
                </div>
              </>
            </div>
            {(isTablet || isSmallDesktop) && renderWarningUI()}
          </div>
        </Box>
        <Box className='flex justify-between items-center flex-wrap gap-4'>
          <div className='xs:w-full'>
            <Tabs
              key={'schedules_tabs'}
              tabsData={tabsData}
              defaultValue={currentTab}
              variant='fullWidth'
            />
          </div>
          <Stack
            direction='row'
            className='flex-wrap gap-4 xs:justify-between items-center xs:flex-1'
          >
            {selectedStatus === SurgeryScheduleState.current && (
              <>
                <div className='md:block lg:block hidden'>
                  {renderWarningUI()}
                </div>
                {!isMobile && (
                  <DatePicker
                    label=''
                    width='mx:w-[308px] sm:w-[220px]'
                    height='h-[55px]'
                    rounded='rounded-2xl'
                    onChangeDate={(val) => {
                      setSelectedDate(dayjs(val));
                    }}
                    defaultValue={selectedDate ?? selectedDate}
                    maxDate={dayjs().add(12, 'month')}
                  />
                )}
              </>
            )}
            <div className='flex items-center justify-between flex-grow'>
              <SearchField
                placeholder={`${t('search')}`}
                className='rounded-2xl xs:h-10 sm:h-13 mx:w-[308px] sm:w-[220px] xs:w-[294px]'
                onChange={debounce((val) => {
                  if (val?.length >= 3 || val?.length === 0) {
                    dispatch(onHandleSearch(val));
                  }
                }, 300)}
              />
              <div className='flex items-end'>
                {isMobile && (
                  <>
                    <Image
                      src={calendarB}
                      alt='calendarB'
                      className='cursor-pointer'
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenDatePicker(!openDatePicker);
                      }}
                      width={40}
                      height={40}
                    />
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className='hidden'
                    >
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <Picker
                          open={openDatePicker}
                          format={BASIC_DATE_FORMAT}
                          onChange={(date: any) => {
                            setSelectedDate(dayjs(date));
                          }}
                          onAccept={() => setOpenDatePicker(false)}
                          onClose={() => setOpenDatePicker(false)}
                          maxDate={dayjs().add(12, 'month')}
                          value={dayjs()}
                        />
                      </LocalizationProvider>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Stack>
          {isMobile && renderWarningUI()}
        </Box>
        <div className='table-container'>
          <div className='table-content'>
            <DataTable
              key={'surgery_schedules'}
              className='border-0 px-4'
              sortObj={sortObj}
              handleOnSort={handleOnSort}
              columns={SurgerySchedulesColumns(t, selectedStatus as SurgeryScheduleState) ?? []}
              data={patients}
              rowCount={totalCount}
              pagination={pagination}
              setPagination={setPagination}
              isLoading={isLoading}
            />
          </div>
        </div>
      </Stack>
      {updateLoading && <Loader />}
    </>
  );
};

export default SurgerySchedulesPage;
