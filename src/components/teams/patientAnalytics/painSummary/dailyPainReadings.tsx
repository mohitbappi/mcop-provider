import { SyntheticEvent, useState } from 'react';
import { PainReadingRow } from './painReadingRow';
import { Tabs } from '@/components/tabs';
import { useTranslations } from 'next-intl';
import { tabData, tabsData } from '@/utils/patientAnalyticsUtils';
import { noReadingIllustration } from '../../../../../public/assets/images';
import Image from 'next/image';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';

export const DailyPainReadings = (props: any) => {
  const {
    painSummary: data,
    headingTextSize = 'text-[13px]',
    timelineTextSize = 'text-[10px]',
    timeTextSize,
    countTextSize,
  } = props;
  const t = useTranslations();
  const { isMobile } = useIsMobile();
  const [selectedTab, setSelectedTab] = useState<string>('am');

  const handleTabChange: <T>(_: SyntheticEvent, tabName: string) => void = (
    _: SyntheticEvent<Element, Event>,
    tabName: string,
  ) => {
    setSelectedTab(tabName);
  };

  return (
    <div className='flex flex-col mt-8 px-2'>
      <span
        className={`font-exo2 ${headingTextSize} font-bold mb-[13px] text-textPrimary-100`}
      >
        {t('dailyPainReadings')}
      </span>
      {data && Object.keys(data).length === 0 ? (
        <div className='h-full w-full flex-1 my-[40px] flex flex-col justify-center items-center'>
          <Image
            src={noReadingIllustration}
            alt='noReadingIllustration'
          />
          <span className='mt-10 font-exo2 font-semibold text-textPrimary-100 text-sm'>
            {t('noReadingsToDisplay')}
          </span>
          <span className='mt-2.5 font-exo2 font-normal text-textSecondary-100 text-base w-[263px] text-center'>
            {t('patientNotReportedReadings')}
          </span>
        </div>
      ) : (
        <>
          <Tabs
            key={'pain_reading_tabs'}
            tabsData={tabsData}
            onValueChange={handleTabChange}
            defaultValue={selectedTab}
            variant={isMobile ? 'fullWidth' : 'scrollable'}
          />
          <div className='flex flex-col border-solid border-[1px] border-borderColor rounded-[13px] mt-6 mb-[60px]'>
            <span
              className={`font-exo2 ${timelineTextSize} font-semibold mb-[13px] pt-[18px] pl-[55px]`}
            >
              {t('timeline')}
            </span>
            {tabData[selectedTab].map((time: string) => {
              const t = data?.[time];

              return (
                <PainReadingRow
                  time={time}
                  countData={t?.count}
                  reportings={t?.recordings}
                  painDetails={t?.details}
                  timeTextSize={timeTextSize}
                  countTextSize={countTextSize}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
