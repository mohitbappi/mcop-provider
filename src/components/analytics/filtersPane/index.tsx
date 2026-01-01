import { useTranslations } from 'next-intl';
import { TimeFrame } from './timeframe';
import Image from 'next/image';
import { dropdownArrow, infoYellow } from '../../../../public/assets/images';
import { useState } from 'react';
import { PatientMetrics } from './patientMetrics';
import { ReportingStats } from './reportingStats';
import { useDispatch } from 'react-redux';
import {
  onApplyFilter,
  onHandleFilterChange,
  onResetFilter,
} from '@/lib/redux/analyticsSlice/analyticsSlice';
import {
  AnalyticsStateModel,
  ValueType,
} from '@/lib/models/analyticsStateModel';
import { AnalyticsFilterType } from '@/utils/enums';
import { StoreType } from '@/lib/redux/store';
import { useSelector } from 'react-redux';
import { filterCount } from '@/utils/analyticsUtils';
import { FiltersPaneProps } from '@/lib/models/filtersPane';

export const FiltersPane = (props: FiltersPaneProps) => {
  const { isGraphGenerated } = props || {};
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState(true);
  const dispatch = useDispatch();
  const { filter, appliedFilters, selectedPhysicians, newSelectedPhysicians } =
    useSelector<StoreType, AnalyticsStateModel>(
      (state) => state.analyticsReducer,
    );
  const count = filterCount(filter);

  const handleChange = (key: string, value: ValueType) => {
    dispatch(onHandleFilterChange({ key, value }));
  };

  const applyFilter = () => {
    dispatch(onApplyFilter(filter));
  };

  const resetFilter = () => {
    dispatch(onResetFilter());
  };

  const renderYellow = () => {
    return (
      <div className='flex items-center'>
        <Image
          src={infoYellow}
          alt='infoYellow'
        />
        <span className='font-exo2 font-normal text-xs text-textPrimary-100/70 ml-2'>
          {t('onlyReportingStatSelected')}
        </span>
      </div>
    );
  };

  return (
    <div className='p-4 bg-white border-solid border-[1px] border-borderColor rounded-2xl flex flex-col'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center xs:items-start xs:flex-col'>
          <div className='flex items-center'>
            <span className='font-exo2 font-normal text-base xs:text-[0.9rem] text-textPrimary-100'>
              {t('filters')}
            </span>
            <span className='ml-5 font-exo2 font-normal text-base text-textPrimary-100'>
              {count > 0
                ? `${count} ${t('selected').toLowerCase()}`
                : t('noFiltersSelected')}
            </span>
          </div>
          {!isOpen && <div className='ml-[70px] xs:mt-2 xs:ml-0'>{renderYellow()}</div>}
        </div>
        <Image
          src={dropdownArrow}
          alt='dropdownArrow'
          className={`transform ${isOpen ? 'rotate-180' : 'rotate-0'} cursor-pointer`}
          onClick={() => setIsOpen(!isOpen)}
        />
      </div>
      {isOpen && (
        <div className='flex flex-col mt-2'>
          <TimeFrame
            onSetDate={(startDate, endDate) => {
              if (startDate && endDate) {
                handleChange(AnalyticsFilterType.duration, [
                  startDate,
                  endDate,
                ]);
              } else {
                handleChange(AnalyticsFilterType.duration, []);
              }
            }}
            filter={filter}
          />
          <div className='mt-2' />
          <PatientMetrics
            handleChange={handleChange}
            filter={filter}
          />
          <div className='mt-2' />
          <ReportingStats
            handleChange={handleChange}
            filter={filter}
            disableOptions={
              (isGraphGenerated
                ? newSelectedPhysicians.length > 2
                : selectedPhysicians.length > 2) &&
              filter.dailyPatientStats.length === 1
            }
          />
          <div className='flex items-center xs:items-start xs:flex-col justify-between'>
            <div className='mt-2'>{renderYellow()}</div>
            <div className='flex items-center xs:self-end'>
              <span
                className={`font-exo2 text-textPrimary-100 font-normal text-base ${count > 0 ? 'cursor-pointer' : 'cursor-not-allowed opacity-40'}`}
                onClick={resetFilter}
              >
                {t('reset')}
              </span>
              {!isGraphGenerated && (
                <span
                  className={`ml-[52px] font-exo2 text-base font-bold text-blue-100 
                   h-10 w-[130px] flex items-center justify-center 
                ${
                  count === 0 || filter === appliedFilters
                    ? 'opacity-40 cursor-not-allowed'
                    : 'cursor-pointer hover:bg-chat-resolve-gradient hover:rounded-lg hover:border-solid hover:border-[1px] hover:border-blue-100'
                }`}
                  onClick={applyFilter}
                >
                  {t('applyFilters')}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
