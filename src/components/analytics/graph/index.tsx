import { useTranslations } from 'next-intl';
import ToggleSwitch from '@/components/toggleSwitch';
import Graph from './graph';
import { useSelector } from 'react-redux';
import { AnalyticsStateModel } from '@/lib/models/analyticsStateModel';
import { StoreType } from '@/lib/redux/store';
import {
  onSetRecordType,
  onSetShowClinic,
} from '@/lib/redux/analyticsSlice/analyticsSlice';
import { useDispatch } from 'react-redux';

export const GraphComponent = () => {
  const t = useTranslations();
  const { graphData, filter, graphLoading, recordType, showClinic } =
    useSelector<StoreType, AnalyticsStateModel>(
      (state) => state.analyticsReducer,
    );

  const dispatch = useDispatch();

  return (
    <div
      className={`flex flex-col border-solid border-[1px] border-borderColor rounded-lg w-full mx:h-[530px] h-[40rem]`}
    >
      <div
        className={`border-solid border-borderColor border-l-0 border-t-0 border-r-0 border-b-[1px] py-8 flex items-center justify-between pr-10 pl-6`}
      >
        <span className='font-exo2 font-medium text-base text-textSecondary-100 xs:mr-4'>
          {t('avgSelectedParameters')}
        </span>
        <ToggleSwitch
          label={t('clinicAvgLine')}
          onClick={(val) => dispatch(onSetShowClinic(val))}
          isReverse
          labelColor='text-textPrimary-100'
          height='h-[31px] xs:h-6'
          width='w-[51px] xs:w-12'
          defaultChecked={showClinic}
          circleClassName='h-[27px] w-[27px] xs:h-5 xs:w-5'
          rightMargin='right-[29px] xs:right-[22px]'
          leftMargin='left-[2px]'
        />
      </div>
      <Graph
        graphData={graphData}
        reportingStatsCount={filter.dailyPatientStats.length}
        loading={graphLoading}
        setRecordType={(recordType) => dispatch(onSetRecordType(recordType))}
        recordType={recordType}
      />
    </div>
  );
};
