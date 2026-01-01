import { useState } from 'react';
import { FigureType, PainStatusColor } from './painStatusColor';
import { CountData, PainDetails } from '@/lib/models/painSummary';
import { getNewPainScoreText } from '@/utils/helpers';
import { useTranslations } from 'next-intl';

export const PainReadingRow = (props: any) => {
  const t = useTranslations();
  
  const {
    time = '00:00 AM',
    reportings = 0,
    countData = {},
    painDetails = {},
    timeTextSize = 'text-[10px]',
    countTextSize = 'text-[13px]'
  } = props || {};

  const [expandedHours, setExpandedHours] = useState<string[]>([]);

  const toggleExpand = (hour: string) => {
    setExpandedHours(
      expandedHours.includes(hour)
        ? expandedHours.filter((h) => h !== hour)
        : [...expandedHours, hour],
    );
  };

  const hasData = Object.keys(countData).length > 0;

  return (
    <div className='relative flex flex-col pl-5 items-center mb-[18px] pr-8'>
      <div className='flex items-center w-full'>
        <div
          className={`w-5 h-5 flex items-center justify-center border-solid border-[1px] rounded border-textSecondary-100/90 ${hasData ? 'cursor-pointer opacity-100' : 'cursor-not-allowed opacity-20'}`}
          onClick={() => hasData && toggleExpand(time)}
        >
          <span className='text-textSecondary-100/90'>{expandedHours.includes(time) ? '-' : '+'}</span>
        </div>
        {expandedHours.includes(time) ? (
            <span className={`font-exo2 font-bold text-textPrimary-100 ${timeTextSize} mr-[21px] ml-[14px]`}>{time}</span>
          ) : (
            <span className={`font-exo2 font-normal text-textSecondary-100/90 ${timeTextSize} mr-[21px] ml-[14px]`}>{time}</span>
          )}
        <div className='relative flex-1'>
          <div className='absolute top-1/2 left-0 right-0 h-[1px] bg-gray-300 transform -translate-y-1/2'></div>
          {!expandedHours.includes(time) && (
            <div className='relative flex justify-center'>
              {Object.entries(countData as CountData).map(
                ([painInd, count]) => {
                  const painIndex: number = parseInt(painInd);
                  const countVal: number = parseInt(count);

                  return (
                    <div className='flex items-center mr-[13px]'>
                      <PainStatusColor painValue={painIndex} />
                      <span className={`font-exo2 font-medium text-textPrimary-100 ${countTextSize} ml-1`}>
                        {countVal}
                      </span>
                    </div>
                  );
                },
              )}
            </div>
          )}
        </div>
        <span className={`font-exo2 font-normal ${timeTextSize} text-textSecondary-100/90 mx-[14px]`}>
          {`${reportings} ${t('reportings')}`}
        </span>
      </div> 
      {expandedHours.includes(time) && (
        <div className='flex flex-col w-full bg-secondary-100/20 pb-4 mt-2 rounded-lg pl-4 pr-[13px] xs:pl-0'>
          {Object.entries(painDetails as PainDetails).map(([time, value]) => {
            const timeVal: string = time;
            const painValue: number = value;

            return (
              <div className='flex pl-6 mt-5 ml-5 items-center justify-between'>
                <div className='flex items-center'>
                  <span className='font-exo2 font-normal text-textSecondary-100/90 xs:text-xs text-[8px] mr-[26px]'>
                    {timeVal}
                  </span>
                  <PainStatusColor
                    painValue={painValue}
                    type={FigureType.bar}
                  />
                </div>
                <span className='font-exo2 font-semibold text-xs ml-1'>
                  {getNewPainScoreText(painValue, t)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
