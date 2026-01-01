import { useTranslations } from 'next-intl';
import { DetailContainer } from '../detailContainer';
import { HealthStatusComponent } from '../healthStatusComponent';
import { HealthCardProps } from '@/lib/models/healthCard';
import Image from 'next/image';
import {
  activity,
  arrowBlue,
  diet,
  medication,
  pain,
  sleep,
} from '../../../../../public/assets/images';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { useState } from 'react';
import { Trend } from '@/utils/enums';
import { useRouter } from 'next/navigation';

export const HealthCard = (props: HealthCardProps) => {
  const t = useTranslations();
  const { analyticsReadings, patientId, treatmentKey } = props || {};
  const {
    activity: activityData,
    diet: dietData,
    medication: medicationData,
    pain: painData,
    sleep: sleepData,
  } = analyticsReadings || {};
  const { isMobile } = useIsMobile();
  const [filter, setFilter] = useState(t('today'));
  const router = useRouter();

  const getVal = () => {
    switch (filter) {
      case t('today'):
        return {
          pain: painData?.lastDay,
          activity: activityData?.lastDay ?? 0,
          diet: dietData?.lastDay ?? 0,
          medication: medicationData?.lastDay ?? 0,
          sleep: sleepData?.lastDay ?? 0,
        };
      case t('last3Days'):
        return {
          pain: painData?.lastThreeDays,
          activity: activityData?.lastThreeDays ?? 0,
          diet: dietData?.lastThreeDays ?? 0,
          medication: medicationData?.lastThreeDays ?? 0,
          sleep: sleepData?.lastThreeDays ?? 0,
        };
      case t('allTime'):
        return {
          pain: painData?.lastWeek,
          activity: activityData?.lastWeek ?? 0,
          diet: dietData?.lastWeek ?? 0,
          medication: medicationData?.lastWeek ?? 0,
          sleep: sleepData?.lastWeek ?? 0,
        };
      default:
        return {
          pain: painData?.lastDay,
          activity: activityData?.lastDay ?? 0,
          diet: dietData?.lastDay ?? 0,
          medication: medicationData?.lastDay ?? 0,
          sleep: sleepData?.lastDay ?? 0,
        };
    }
  };

  return (
    <DetailContainer
      className='mt-4'
      label={t('healthStats')}
      hasPopupMenu
      options={[
        { label: t('today'), value: t('today') },
        { label: t('last3Days'), value: t('last3Days') },
        { label: t('allTime'), value: t('allTime') },
      ]}
      defaultExpanded
      hasAccordion={isMobile}
      onSelectValue={(option) => setFilter(option.value)}
    >
      <div className='flex flex-col'>
        <div className='flex items-center'>
          <HealthStatusComponent
            label={t('pain')}
            icon={pain}
            percentValue={
              getVal().pain ? `${Math.abs(Number(getVal().pain))}%` : '-'
            }
            trend={
              getVal().pain
                ? (getVal().pain ?? 0) > 0
                  ? Trend.increase
                  : Trend.decrease
                : undefined
            }
            hasRightBorder
          />
          <HealthStatusComponent
            label={t('sleep')}
            icon={sleep}
            percentValue={
              getVal().sleep ? `${Math.abs(Number(getVal().sleep))}%` : '-'
            }
            trend={
              getVal().sleep
                ? (getVal().sleep ?? 0) > 0
                  ? Trend.increase
                  : Trend.decrease
                : undefined
            }
          />
        </div>
        <div className='flex items-center'>
          <HealthStatusComponent
            label={t('activity')}
            icon={activity}
            percentValue={
              getVal().activity
                ? `${Math.abs(Number(getVal().activity))}%`
                : '-'
            }
            trend={
              getVal().activity
                ? (getVal().activity ?? 0) > 0
                  ? Trend.increase
                  : Trend.decrease
                : undefined
            }
            hasRightBorder
          />
          <HealthStatusComponent
            label={t('medication')}
            icon={medication}
            percentValue={
              getVal().medication
                ? `${Math.abs(Number(getVal().medication))}%`
                : '-'
            }
            trend={
              getVal().medication
                ? (getVal().medication ?? 0) > 0
                  ? Trend.increase
                  : Trend.decrease
                : undefined
            }
          />
        </div>
        <div className='flex items-center'>
          <HealthStatusComponent
            label={t('diet')}
            icon={diet}
            percentValue={
              getVal().diet ? `${Math.abs(Number(getVal().diet))}%` : '-'
            }
            trend={
              getVal().diet
                ? (getVal().diet ?? 0) > 0
                  ? Trend.increase
                  : Trend.decrease
                : undefined
            }
            hasRightBorder
            hasBottomBorder={false}
          />
          <div
            className='flex items-center ml-11 xs:ml-5 cursor-pointer'
            onClick={() =>
              router.push(
                `/en/clinic/1/teams/patient-analytics?patient_id=${patientId ?? ''}&treatment_key=${treatmentKey ?? ''}`,
              )
            }
          >
            <span className='font-exo2 text-base text-blue-100 font-semibold mr-1'>
              {t('viewAnalytics')}
            </span>
            <Image
              src={arrowBlue}
              alt='arrowBlue'
            />
          </div>
        </div>
      </div>
    </DetailContainer>
  );
};
