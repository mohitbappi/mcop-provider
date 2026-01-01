'use client';

import { DemographicsCard } from '@/components/teams/patientAnalytics/demographicsCard';
import { SurgeryDetails } from '@/components/teams/patientAnalytics/surgeryDetails';
import { GraphLeftPane } from '@/components/teams/patientAnalytics/graphLeftPane';
import { GraphRightPane } from '@/components/teams/patientAnalytics/graphRightPane';
import { useTranslations } from 'next-intl';
import { useDispatch, useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { PatientAnalyticsStateModel } from '@/lib/models/patientAnalyticsStateModel';
import { getAge, hasPermissions } from '@/utils/helpers';
import { useEffect } from 'react';
import { getSurgeryLocation } from '@/utils/patientAnalyticsUtils';
import { GraphRecordType } from '@/utils/enums';
import { notFound, useRouter, useSearchParams } from 'next/navigation';
import { CircularProgress } from '@mui/material';
import { CommonHeader } from '@/components/commonHeader';
import { onFetchPatientAnalyticsGraph } from '@/lib/redux/patientAnalyticsSlice/patientAnalyticsSlice';
import {
  onFetchPatientInfo,
  onFetchReadings,
} from '@/lib/redux/userProfileDetailsSlice/userProfileDetailsSlice';
import { GlobalStateModel } from '@/lib/models/globalStateModel';

const PatientAnalyticsPage = () => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const router = useRouter();

  const {
    analyticsReadings,
    patientDetails,
    painSummary,
    patientAnalytics,
    currHealthParameter,
    recordType = GraphRecordType.daily,
    isLoading,
    isRefreshing,
    refreshSuccess,
    graphLoading,
  } = useSelector<StoreType, PatientAnalyticsStateModel>(
    (state) => state.patientAnalyticsReducer,
  );

  const {
    birthDate = '',
    gender = '',
    patientName = '',
    physicianName = '',
    surgeryType = '',
    treatmentStartDate = 0,
    trajectoryScore = 0,
    profileImage = '',
    phoneNumber = '-',
    email = '-',
    surgeryLocation = '-',
    pod = 0,
    lastTrajectoryScore,
    treatmentStatus,
  } = patientDetails || {};
  const searchParams = useSearchParams();
  const treatmentKey = searchParams.get('treatment_key');
  const patientId = searchParams.get('patient_id');

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  useEffect(() => {
    if (!hasPermissions(userData?.role, 'patientAnalytics', rolesConfig)) {
      return router.push('/en/not-found');
    }
  }, [userData, rolesConfig]);

  if (!treatmentKey || !patientId) {
    return router.push('/en/clinic/1/teams');
  }

  useEffect(() => {
    if (refreshSuccess) {
      dispatch(
        onFetchPatientAnalyticsGraph({
          treatmentKey: parseInt(treatmentKey ?? ''),
          recordType: recordType,
        }),
      );
    }
  }, [recordType, refreshSuccess]);

  useEffect(() => {
    if (treatmentKey) {
      dispatch(onFetchReadings(parseInt(treatmentKey)));
    }
  }, [treatmentKey]);

  useEffect(() => {
    if (patientId) {
      dispatch(onFetchPatientInfo(patientId));
    }
  }, [patientId]);

  if (isLoading) {
    return (
      <div className='bg-white h-screen w-screen items-center justify-center flex'>
        <CircularProgress />
      </div>
    );
  }

  return (
    <>
      <CommonHeader
        title={`${patientName}'s ${t('stats')}`}
        titleFont='xs:text-base sm:text-lg mx:text-2xl font-bold'
        hasBack={true}
        onBackClick={() => {
          router.back();
        }}
      />
      <div className='flex flex-col pl-5 pr-5 sm:pl-[61px] sm:pr-12'>
        <div className='flex flex-col md:flex-row item-center justify-between mt-4 sm:mt-12'>
          <div className='flex flex-col mr-0 mx:mr-[79px] w-full md:w-1/2'>
            <span className='mb-4 font-exo2 font-bold text-lg md:text-xl text-textPrimary-100'>
              {t('patientDemographics')}
            </span>
            <DemographicsCard
              name={patientName}
              gender={gender}
              age={getAge(birthDate) ?? '-'}
              mobile={phoneNumber}
              email={email}
              profileImage={profileImage}
            />
          </div>
          <div className='flex flex-col w-full md:w-1/2 mt-4 md:mt-0'>
            <span className='mb-4 font-exo2 font-bold text-lg md:text-xl text-textPrimary-100'>
              {t('surgeryDetails')}
            </span>
            <SurgeryDetails
              pod={pod}
              treatmentStatus={treatmentStatus}
              treatmentStartDate={treatmentStartDate}
              trajectoryScore={trajectoryScore}
              physicianName={physicianName}
              surgeryLocation={getSurgeryLocation(surgeryType, surgeryLocation)}
              lastTrajectoryScore={lastTrajectoryScore}
            />
          </div>
        </div>
        <div className='h-[1px] bg-borderColor my-6' />
        <div className='flex flex-col mb-[50px]'>
          <span className='mb-4 font-exo2 font-bold text-xl text-textPrimary-100'>
            {t('reportingStats')}
          </span>
          <div className='flex flex-col md:flex-row'>
            <GraphLeftPane
              analyticsReadings={analyticsReadings}
              recoveryScore={trajectoryScore}
              selectedIndex={currHealthParameter}
            />
            <GraphRightPane
              painSummary={painSummary}
              graphData={patientAnalytics}
              isRefreshing={isRefreshing}
              graphLoading={graphLoading}
              patientName={patientName}
              selectedIndex={currHealthParameter}
              recordType={recordType}
              surgeryDate={treatmentStartDate}
              treatmentKey={parseInt(treatmentKey ?? '0')}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default PatientAnalyticsPage;
