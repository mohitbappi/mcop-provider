import { DATE_FORMAT_DDMMMYYYY } from '@/utils/constants';
import { getDateFormattedFromString } from '@/utils/helpers';
import { useTranslations } from 'next-intl';
import React from 'react';

export interface ReportSummaryCardProps {
  recordDate: string;
  pain: number | null;
  sleep: number | null;
  activity: number | null;
  medication: number | null;
  diet: number | null;
  className: string | null;
  onClick: () => void;
}

export const ReportSummaryCard = React.forwardRef<
  HTMLDivElement,
  ReportSummaryCardProps
>((props, ref) => {
  const t = useTranslations();
  const {
    recordDate,
    pain,
    sleep,
    activity,
    medication,
    diet,
    onClick,
    className = 'border-borderColor',
  } = props || {};

  const renderDetails = (key: string, value: string) => {
    return (
      <>
        <span className='font-exo2 font-normal text-base text-textSecondary-100'>
          {key}
        </span>
        <span className='font-exo2 font-semibold text-base text-textPrimary-100'>
          {value}
        </span>
      </>
    );
  };

  return (
    <div
      className={`flex flex-col border-solid border-[1px] rounded-lg mx-4 mt-4 bg-white ${className}`}
      onClick={onClick}
      ref={ref}
    >
      <div className='flex border-solid border-borderColor border-l-0 border-t-0 border-r-0 border-b-[1px] pl-4 py-4'>
        <span className='font-exo2 font-medium text-base text-textSecondary-100'>
          {getDateFormattedFromString(recordDate, DATE_FORMAT_DDMMMYYYY)}
        </span>
      </div>
      <div className='flex justify-between'>
        <div className='flex flex-col pt-2 pl-6 mr-1'>
          <div className='flex flex-col mb-4'>
            {renderDetails(t('pain'), pain ? `${pain}%` : '-')}
          </div>
          <div className='flex flex-col pb-6'>
            {renderDetails(t('activity'), activity ? `${activity}%` : '-')}
          </div>
        </div>
        <div className='flex flex-col pt-2'>
          <div className='flex flex-col mb-4'>
            {renderDetails(t('sleep'), sleep ? `${sleep}%` : '-')}
          </div>
          <div className='flex flex-col pb-6'>
            {renderDetails(
              t('medication'),
              medication ? `${medication}%` : '-',
            )}
          </div>
        </div>
        <div className='flex flex-col pt-2 pr-[35px]'>
          <div className='flex flex-col mb-4'>
            {renderDetails(t('diet'), diet ? `${diet}%` : '-')}
          </div>
        </div>
      </div>
    </div>
  );
});
