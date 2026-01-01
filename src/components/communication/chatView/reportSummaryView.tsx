import { ReportSummaryViewProps } from '@/lib/models/reportSummaryView';
import {
  getPainDotColor,
  getPainReportingLabel,
} from '@/utils/communicationUtils';
import { capitalizeFirstLetter } from '@/utils/helpers';
import { useTranslations } from 'next-intl';

export const ReportSummaryView = (props: ReportSummaryViewProps) => {
  const { data } = props || {};
  const t = useTranslations();

  return (
    <div className='flex flex-col items-center relative'>
      <div className='absolute w-[145px] h-[33px] rounded-lg border-solid border-borderColor flex justify-center items-center bg-white'>
        <span className='font-exo2 font-medium text-sm text-textPrimary-100'>
          {t('reportSummary')}
        </span>
      </div>
      <div className='flex flex-col px-4 pb-4 bg-white border-solid border-borderColor rounded-lg w-full mt-4 pt-5'>
        {Object.entries(data ?? {}).map(([key, val], ind) => (
          <div
            key={key}
            className={`flex items-center justify-between border-solid ${ind !== Object.entries(data ?? {}).length - 1 ? 'border-b-[1px] pt-3 pb-3' : 'border-b-0 pt-3'} border-borderColor border-t-0 border-l-0 border-r-0`}
          >
            <span className='font-exo2 font-normal text-base text-textPrimary-100'>
              {capitalizeFirstLetter(key)}
            </span>
            {key === 'pain' ? (
              <div className='flex items-center'>
                <div
                  className={`h-[7px] w-[7px] rounded-full ${getPainDotColor(val)}`}
                />
                <span className='ml-1 font-exo2 font-semibold text-base text-textPrimary-100'>
                  {getPainReportingLabel(val, t)}
                </span>
              </div>
            ) : (
              <span className='font-exo2 font-semibold text-base text-textPrimary-100'>
                {`${val}%`}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
