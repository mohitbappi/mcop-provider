'use client';

import { FiltersPane } from '@/components/analytics/filtersPane';
import { GraphComponent } from '@/components/analytics/graph';
import { PhysiciansPane } from '@/components/analytics/physiciansPane';
import { PhysiciansTable } from '@/components/analytics/physiciansTable';
import { GradientButton } from '@/components/button';
import { AnalyticsStateModel } from '@/lib/models/analyticsStateModel';
import {
  onApplyFilter,
  onFetchPhysicianAnalytics,
  onResetState,
  onSelectPhysicians,
  onSetNewPhysicians,
  onSetShowClinic,
} from '@/lib/redux/analyticsSlice/analyticsSlice';
import { StoreType } from '@/lib/redux/store';
import {
  filterCount,
  getCommonIds,
  getFilterData,
} from '@/utils/analyticsUtils';
import { DUMMY_CLINIC_ID } from '@/utils/constants';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { ReportingStatsType } from '@/utils/enums';
import { Option } from '@/lib/models/customDropdown';
import { CommonHeader } from '@/components/commonHeader';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { hasPermissions } from '@/utils/helpers';
import { useRouter } from 'next/navigation';

const AnalyticsPage = () => {
  const t = useTranslations();
  const {
    filter,
    appliedFilters,
    selectedPhysicians,
    recordType,
    showClinic,
    newSelectedPhysicians,
  } = useSelector<StoreType, AnalyticsStateModel>(
    (state) => state.analyticsReducer,
  );
  const count = filterCount(filter);
  const dispatch = useDispatch();
  const router = useRouter();
  const [isGraphGenerated, setIsGraphGenerated] = useState(false);
  const isSelectedPhysiciansChanged = getCommonIds(
    newSelectedPhysicians,
    selectedPhysicians,
  );

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  useEffect(() => {
    if (!hasPermissions(userData?.role, 'clinicAnalytics', rolesConfig)) {
      return router.push('/en/not-found');
    }
  }, [userData, rolesConfig]);

  useEffect(() => {
    const filterData = localStorage.getItem(DUMMY_CLINIC_ID.toString()) ?? '';

    if (filterData !== 'undefined' && filterData) {
      dispatch(onApplyFilter(JSON.parse(filterData)));
    }

    return () => {
      dispatch(onResetState());
    };
  }, []);

  useEffect(() => {
    if (isGraphGenerated) {
      onGenerateGraph(
        isGraphGenerated ? newSelectedPhysicians : selectedPhysicians,
      );
    }
  }, [recordType, showClinic]);

  const onGenerateGraph = (selectedPhysiciansData: Option[]) => {
    dispatch(
      onFetchPhysicianAnalytics({
        providers: selectedPhysiciansData.map((e) => e.id),
        recordType,
        showClinic,
        reportingStats: filter.dailyPatientStats.map(
          (e) => e.id as ReportingStatsType,
        ),
        ...getFilterData(filter),
      }),
    );
  };

  const onClickGenerateGraph = () => {
    if (isGraphGenerated) {
      dispatch(
        onSelectPhysicians({
          all: true,
          isAdd: true,
          data: newSelectedPhysicians,
        }),
      );
    } else {
      setTimeout(() => {
        dispatch(onSetShowClinic(selectedPhysicians.length <= 2));
      }, 500);
    }

    setIsGraphGenerated(true);
    onGenerateGraph(
      isGraphGenerated ? newSelectedPhysicians : selectedPhysicians,
    );
    dispatch(
      onSetNewPhysicians(
        isGraphGenerated ? newSelectedPhysicians : selectedPhysicians,
      ),
    );
  };

  const onBackClick = () => {
    setIsGraphGenerated(false);
    dispatch(
      onSelectPhysicians({
        data: selectedPhysicians,
        all: true,
        isAdd: false,
      }),
    );
  };

  return (
    <>
      <CommonHeader
        title={t('analytics')}
        hasBack={isGraphGenerated}
        onBackClick={onBackClick}
        paddingHorizontal='xs:px-0 px-[26px]'
        height='h-[52px]'
        titleFont='text-xl font-bold'
      />
      <div className='bg-white mx:px-10 px-4 pb-10 flex flex-col w-full h-full'>
        <div className='flex items-center justify-between mt-6'>
          {!isGraphGenerated && (
            <span className='font-exo2 font-semibold text-xl xs:text-base text-textPrimary-100'>
              {t('selectFiltersAdjustPhysician')}
            </span>
          )}
          <div className={`flex justify-end ${isGraphGenerated && 'w-full'}`}>
            <GradientButton
              label={t('generateGraph')}
              onClick={onClickGenerateGraph}
              className='w-[160px] h-10 xs:w-[160px] sm:w-[160px]'
              disabled={
                (isGraphGenerated
                  ? filter === appliedFilters && !isSelectedPhysiciansChanged
                  : filter !== appliedFilters) ||
                count === 0 ||
                (isGraphGenerated
                  ? newSelectedPhysicians.length === 0
                  : selectedPhysicians.length === 0) ||
                filter.dailyPatientStats.length === 0
              }
            />
          </div>
        </div>
        <div className='mt-4'>
          <FiltersPane isGraphGenerated={isGraphGenerated} />
          {isGraphGenerated && (
            <>
              <div className='mt-4' />
              <PhysiciansPane />
            </>
          )}
          <div className='mt-4' />
          {isGraphGenerated ? <GraphComponent /> : <PhysiciansTable />}
        </div>
      </div>
    </>
  );
};

export default AnalyticsPage;
