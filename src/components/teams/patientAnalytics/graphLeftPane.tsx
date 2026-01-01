import { useTranslations } from 'next-intl';
import {
  activity,
  diet,
  medication,
  pain,
  recovery,
  sleep,
} from '../../../../public/assets/images';
import { HealthParameterType, Trend } from '@/utils/enums';
import { GraphLeftPaneProps } from '@/lib/models/graphModel';
import { setCurrentHealthParameter } from '@/lib/redux/patientAnalyticsSlice/patientAnalyticsSlice';
import { HealthParameter } from './healthParameter';
import { useDispatch } from 'react-redux';

export const GraphLeftPane = (props: GraphLeftPaneProps) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { analyticsReadings, recoveryScore, selectedIndex } = props || {};
  const {
    activity: activityData,
    diet: dietData,
    medication: medicationData,
    pain: painData,
    sleep: sleepData,
  } = analyticsReadings || {};

  const recoveryData = {'mainScore': recoveryScore ?? 0}

  const healthParameters = [
    {
      key: HealthParameterType.recovery,
      label: t('recovery'),
      icon: recovery,
      data: recoveryData,
    },
    { key: HealthParameterType.pain, label: t('pain'), icon: pain, data: painData },
    { key: HealthParameterType.sleep, label: t('sleep'), icon: sleep, data: sleepData },
    {
      key: HealthParameterType.activity,
      label: t('activity'),
      icon: activity,
      data: activityData,
    },
    {
      key: HealthParameterType.medication,
      label: t('medication'),
      icon: medication,
      data: medicationData,
    },
    { key: HealthParameterType.diet, label: t('diet'), icon: diet, data: dietData },
  ];

  const handleParameterClick = (key: HealthParameterType) => {
    dispatch(setCurrentHealthParameter({currHealthParameter: key}));
  };

  return (
    <div className='flex overflow-x-auto md:overflow-x-visible md:flex-col border-solid border-[1px] border-borderColor rounded-lg mb-2 md:mb-0 py-1'>
      {healthParameters.map((param) => {
        const value = param.data?.mainScore ?? 0;
        const isSelected = selectedIndex === param.key;
        return (
          <div
            key={param.key}
            onClick={() => handleParameterClick(param.key)}
            className={`cursor-pointer ${isSelected ? ' border-solid border-[1px] border-blue-100  bg-blue-100/5 shadow-md' : 'border-transparent'} border-2 rounded-md`}
          >
            <HealthParameter
              key={param.key}
              label={param.label}
              icon={param.icon}
              percentValue={value ? `${Math.abs(Number(value))}%` : '-'}
              trend={
                value
                  ? value > 0
                    ? Trend.increase
                    : Trend.decrease
                  : undefined
              }
            />
          </div>
        );
      })}
    </div>
  );
};
