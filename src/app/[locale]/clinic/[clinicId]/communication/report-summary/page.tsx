'use client';

import { useTranslations } from 'next-intl';
import { useDispatch, useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { PatientAnalyticsStateModel } from '@/lib/models/patientAnalyticsStateModel';
import { getDateFormattedFromString, hasPermissions } from '@/utils/helpers';
import { useEffect, useRef, useState } from 'react';
import { DailyPrompts } from '@/components/teams/patientAnalytics/painSummary/dailyPrompts';
import { DailyPainReadings } from '@/components/teams/patientAnalytics/painSummary/dailyPainReadings';
import { ReportSummaryCard } from '@/components/communication/reportSummaryCard';
import { UserProfileDetailsStateModel } from '@/lib/models/userProfileDetailsStateModel';
import { PatientDetailCard } from '@/components/communication/patientDetailCard';
import dayjs, { Dayjs } from 'dayjs';
import Image from 'next/image';
import {
  calendarBlack,
  dropdownArrow,
  goBackIcon,
} from '../../../../../../../public/assets/images';
import { DatePicker as Picker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { CircularProgress } from '@mui/material';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { BASIC_DATE_FORMAT, DATE_FORMAT_DDMMMYYYY } from '@/utils/constants';
import { CommunicationStateModel } from '@/lib/models/communicationStateModel';
import {
  onFetchFollowUpReadings,
  onFetchPainSummary,
} from '@/lib/redux/patientAnalyticsSlice/patientAnalyticsSlice';
import { onFetchAllReadings } from '@/lib/redux/userProfileDetailsSlice/userProfileDetailsSlice';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { useWindowSize } from '@/lib/appHooks/useWindowSize';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import {
  onChangeUnreadCount,
  onFetchChatThreadDetails,
  onSetSelectedPatient,
} from '@/lib/redux/communicationReducer/communicationSlice';

const ReportSummaryPage = () => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const router = useRouter();
  const [openDatePicker, setOpenDatePicker] = useState(false);
  const searchParams = useSearchParams();
  const treatmentKey = parseInt(searchParams.get('treatment_key') ?? '');
  const patientId = searchParams.get('patient_id') ?? '';
  const { isMobile } = useIsMobile();
  const { patientData: selectedPatient } = useSelector<
    StoreType,
    CommunicationStateModel
  >((state) => state.communicationReducer);
  const {
    painSummary,
    promptReadings,
    isLoading: summaryLoading,
  } = useSelector<StoreType, PatientAnalyticsStateModel>(
    (state) => state.patientAnalyticsReducer,
  );
  const { width } = useWindowSize();

  const { allAnalyticsReadings, readingLoading: isLoading } = useSelector<
    StoreType,
    UserProfileDetailsStateModel
  >((state) => state.userProfileDetailsReducer);

  const [selectedRecordDate, setSelectedRecordDate] = useState<
    Dayjs | undefined
  >(undefined);
  const [minDate, setMinDate] = useState<Dayjs | undefined>(undefined);
  const [maxDate, setMaxDate] = useState<Dayjs | undefined>(undefined);
  const [showRightPart, setShowRightPart] = useState(false);
  const tileRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  const calendarIconRef = useRef(null);
  useEffect(() => {
    if (!hasPermissions(userData?.role, 'userReportSummary', rolesConfig)) {
      return router.push('/en/not-found');
    }
  }, [userData, rolesConfig]);

  useEffect(() => {
    if (treatmentKey) {
      dispatch(onFetchAllReadings(treatmentKey));
    }
  }, [treatmentKey]);

  useEffect(() => {
    if (treatmentKey && selectedRecordDate) {
      dispatch(
        onFetchPainSummary({
          treatmentKey,
          recordDate: selectedRecordDate.format(BASIC_DATE_FORMAT),
        }),
      );

      dispatch(
        onFetchFollowUpReadings({
          treatmentKey,
          recordDate: selectedRecordDate.format(BASIC_DATE_FORMAT),
        }),
      );
    }
  }, [treatmentKey, selectedRecordDate]);

  useEffect(() => {
    if (patientId) {
      dispatch(onFetchChatThreadDetails(patientId));
      dispatch(onChangeUnreadCount(patientId));
    } else {
      dispatch(onSetSelectedPatient(null));
    }
  }, [patientId]);

  useEffect(() => {
    if (allAnalyticsReadings && allAnalyticsReadings.length > 0) {
      setMaxDate(dayjs(allAnalyticsReadings[0].recordDate));
      setMinDate(
        dayjs(allAnalyticsReadings[allAnalyticsReadings.length - 1].recordDate),
      );
      setSelectedRecordDate(dayjs(allAnalyticsReadings[0].recordDate));
    }
  }, [allAnalyticsReadings]);

  useEffect(() => {
    if (
      selectedRecordDate &&
      tileRefs.current[selectedRecordDate.format(BASIC_DATE_FORMAT)]
    ) {
      tileRefs.current[
        selectedRecordDate.format(BASIC_DATE_FORMAT)
      ]?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [selectedRecordDate]);

  const handlePreviousDay = () => {
    const previousDay = dayjs(selectedRecordDate).subtract(1, 'day');
    if (previousDay.isAfter(dayjs(minDate).subtract(1, 'day'))) {
      setSelectedRecordDate(previousDay);
    }
  };

  const handleNextDay = () => {
    const nextDay = dayjs(selectedRecordDate).add(1, 'day');
    if (nextDay.isBefore(dayjs(maxDate).add(1, 'day'))) {
      setSelectedRecordDate(nextDay);
    }
  };

  const renderLoader = (width = 'w-full') => {
    return (
      <div
        className={`h-screen ${width} bg-white items-center justify-center flex`}
      >
        <CircularProgress />
      </div>
    );
  };

  const handleCardClick = () => {
    setShowRightPart(true);
  };

  return (
    <div
      className='flex flex-1 w-full h-full fixed'
      onClick={() => setOpenDatePicker(false)}
    >
      <>
        <div
          className={`flex flex-col mt-[-20px] lg:w-[550px] md:w-[520px] mx:w-[490px] xs:w-full sm:w-full xs:shadow-none shadow-rightOnly h-full overflow-hidden pb-20 lg:pr-[10px] md:pr-[10px] mx:pr-[10px] sm:pr-[10px] ${showRightPart ? 'hidden lg:flex md:flex mx:flex' : 'flex'}`}
        >
          <div className='flex justify-between items-center'>
            <div className='flex pt-[49px] items-center px-4 visible mx:hidden'>
              <Image
                src={goBackIcon}
                alt='goBackIcon'
                className='cursor-pointer'
                onClick={() => router.back()}
              />
              <span className='font-exo2 ml-4 font-medium text-textPrimary-100 text-base'>
                {t('back')}
              </span>
            </div>

            <span className='font-exo2 font-medium lg:text-2xl md:text-2xl mx:text-2xl sm:text-xl xs:text-lg mx:pl-[28px] pt-[49px] '>
              {t('reportSummaries')}
            </span>
            <div></div>
          </div>
          <div className='mt-7 bg-textSecondary-200 rounded-2xl mx-6 flex flex-col'>
            <PatientDetailCard
              key={selectedPatient?.patientId}
              imageUrl={selectedPatient?.profileImage ?? ''}
              patientName={selectedPatient?.patientName ?? ''}
              onTapPatient={() => {}}
              isArchived={false}
              lastMessage={selectedPatient?.lastMessage ?? ''}
              msgTime={selectedPatient?.msgTime ?? dayjs().valueOf() / 1000}
              isSelected={false}
              className='cursor-default hover:bg-textSecondary-200'
              bgColor='bg-textSecondary-200'
              unreadCount={0}
            />
            {isLoading ? (
              renderLoader()
            ) : (
              <div className='mt-2 flex flex-col overflow-y-auto h-screen pb-[270px]'>
                {allAnalyticsReadings &&
                  allAnalyticsReadings?.map((ele) => {
                    const isSelected =
                      ele.recordDate ===
                      selectedRecordDate?.format(BASIC_DATE_FORMAT);
                    return (
                      <ReportSummaryCard
                        key={ele.recordDate}
                        recordDate={ele.recordDate}
                        pain={ele.pain}
                        sleep={ele.sleep}
                        activity={ele.activity}
                        medication={ele.medication}
                        diet={ele.diet}
                        className={`cursor-pointer ${
                          isSelected
                            ? ' border-borderColor mx:border-blue-100'
                            : 'border-borderColor'
                        }`}
                        onClick={() => {
                          setSelectedRecordDate(dayjs(ele.recordDate));
                          handleCardClick();
                        }}
                        ref={(el) => {
                          tileRefs.current[ele.recordDate] = el;
                        }}
                      />
                    );
                  })}
              </div>
            )}
          </div>
        </div>
        {showRightPart && (summaryLoading || isLoading) ? (
          renderLoader('')
        ) : (
          <div
            className={`flex flex-col pl-2 sm:pl-10 w-full mx:w-full mx:pr-24 h-full ${
              showRightPart ? 'block' : 'hidden mx:block'
            }`}
          >
            <div className='flex items-center justify-between mb-8 bg-white w-full mx:w-full pt-4 lg:pr-5 md:pr-5 mx:pr-10 sm:pr-20 xs:pr-5'>
              <div className='flex items-center'>
                <Image
                  src={goBackIcon}
                  alt='goBackIcon'
                  className='cursor-pointer'
                  onClick={() => {
                    if (showRightPart) {
                      setShowRightPart(false);
                    } else {
                      router.back();
                    }
                  }}
                />
                <span className='font-exo2 ml-4 font-medium text-textPrimary-100 text-base'>
                  {t('back')}
                </span>
              </div>
              <div className='flex items-center'>
                <div className='flex items-center justify-end w-[50px]'>
                  <Image
                    src={dropdownArrow}
                    alt='dropdownArrow'
                    className='cursor-pointer transform rotate-90'
                    height={isMobile ? 15 : 20}
                    width={isMobile ? 15 : 20}
                    onClick={handlePreviousDay}
                  />
                </div>
                <span className='font-exo2 font-medium text-textPrimary-100 mx:text-2xl sm:text-xl xs:text-base mx-6'>
                  {getDateFormattedFromString(
                    selectedRecordDate?.format(BASIC_DATE_FORMAT) ?? '',
                    DATE_FORMAT_DDMMMYYYY,
                  )}
                </span>
                <div className='flex items-center justify-start w-[50px]'>
                  <Image
                    src={dropdownArrow}
                    alt='dropdownArrow'
                    className='cursor-pointer transform -rotate-90'
                    height={isMobile ? 15 : 20}
                    width={isMobile ? 15 : 20}
                    onClick={handleNextDay}
                  />
                </div>
              </div>
              <Image
                src={calendarBlack}
                alt='calendarBlack'
                className='cursor-pointer'
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDatePicker(!openDatePicker);
                }}
                ref={calendarIconRef}
              />
              <div
                onClick={(e) => e.stopPropagation()}
                className='hidden'
              >
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <Picker
                    open={openDatePicker}
                    format={BASIC_DATE_FORMAT}
                    onChange={(date) => {
                      setSelectedRecordDate(dayjs(date));
                    }}
                    onAccept={() => setOpenDatePicker(false)}
                    onClose={() => setOpenDatePicker(false)}
                    minDate={minDate}
                    maxDate={maxDate}
                    slotProps={{
                      desktopPaper: {
                        sx: {
                          position: 'absolute',
                          zIndex: 1000,
                        },
                      },
                      popper: {
                        anchorEl: calendarIconRef.current,
                        modifiers: [
                          {
                            name: 'offset',
                            options: {
                              offset: [-280, 10],
                            },
                          },
                        ],
                      },
                    }}
                    value={selectedRecordDate}
                  />
                </LocalizationProvider>
              </div>
            </div>
            <div className='flex flex-col overflow-y-auto h-screen flex-grow mt-[72px] mx:pb-[170px] pb-[600px] mx:pr-1 sm:pr-10 xs:pr-2'>
              <DailyPrompts
                promptReadings={promptReadings}
                promptTextSize={'text-base'}
                timeTextSize={'text-xs'}
              />
              <DailyPainReadings
                painSummary={painSummary}
                headingTextSize={'text-base'}
                timelineTextSize={'text-xs'}
                timeTextSize={'text-sm'}
                countTextSize={'text-base'}
              />
            </div>
          </div>
        )}
      </>
    </div>
  );
};

export default ReportSummaryPage;
