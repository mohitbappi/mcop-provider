import { useTranslations } from 'next-intl';
import { PainStatusColor } from './painStatusColor';
import { DailyPromptsProps } from '@/lib/models/dailyPrompts';
import {
  getDateFormattedFromString,
  getNewPainScoreText,
} from '@/utils/helpers';
import { DailyPromptHeading } from './dailyPromptHeading';

export const DailyPrompts = (props: DailyPromptsProps) => {
  const {
    promptReadings,
    promptTextSize = 'text-xs',
    timeTextSize = 'text-[10px]',
  } = props || {};
  const { morning, evening } = promptReadings || {};
  const t = useTranslations();

  const morningPain =
    morning && morning.pain != null
      ? getNewPainScoreText(morning.pain, t)
      : '-';
  const eveningPain =
    evening && evening.pain != null
      ? getNewPainScoreText(evening.pain, t)
      : '-';

  return (
    <div className='flex flex-col md:flex-row bg-textSecondary-200 rounded-2xl py-4 px-2 mx:pl-4 mx:pr-4'>
      <div className='flex flex-col pt-5 pl-5 pb-2 pr-2 bg-white mr-[13px] rounded-md md:w-1/2 w-full'>
        <DailyPromptHeading
          promptTextSize={promptTextSize}
          label={t('morningPrompt')}
        />
        <div className='flex pl-0 sm:pl-5 sm:items-center'>
          <div className='flex justify-between'>
            <div className='flex items-center'>
              {morning && morning.pain != -1 && (
                <PainStatusColor painValue={morning.pain} />
              )}
              <div className='flex bg-white mx-[10px]'>
                <span
                  className={`font-exo2 ${promptTextSize} font-medium text-textPrimary-100`}
                >{`${morningPain} ${t('pain')}`}</span>
              </div>
            </div>
            <div className='flex bg-secondary-100 rounded'>
              <span
                className={`font-exo2 ${promptTextSize} font-medium text-textPrimary-100 px-2 py-1`}
              >
                {`${morning?.sleep ? `${morning.sleep}%` : '-'} ${t('sleep')}`}
              </span>
            </div>
          </div>
        </div>
        <span
          className={`font-exo2 font-normal ${timeTextSize} text-secondary-200 mt-2 self-end flex`}
        >
          {getDateFormattedFromString(
            morning?.recordTime ?? '',
            'HH:MM A',
            true,
          )}
        </span>
      </div>
      <div className='flex flex-col mt-3 md:mt-0 pt-5 pl-5 pb-2 pr-2 bg-white rounded-md lg:w-1/2 md:w-1/2 mx:w-full sm:w-full xs:w-full'>
        <DailyPromptHeading
          promptTextSize={promptTextSize}
          label={t('eveningPrompt')}
        />
        <div className='flex flex-col sm:flex-row pl-0 sm:pl-5 sm:items-center'>
          <div className='flex justify-between'>
            <div className='flex items-center'>
              {evening && evening.pain != -1 && (
                <PainStatusColor painValue={evening?.pain ?? 0} />
              )}
              <div className='flex bg-white mx-[10px]'>
                <span
                  className={`font-exo2 ${promptTextSize} font-medium text-textPrimary-100`}
                >{`${eveningPain} ${t('pain')}`}</span>
              </div>
            </div>
            <div className='flex bg-secondary-100 rounded mr-0 sm:mr-[10px]'>
              <span
                className={`font-exo2 ${promptTextSize} font-medium text-textPrimary-100 px-2 py-1`}
              >
                {`${evening?.diet ? `${evening.diet}%` : '-'} ${t('diet')}`}
              </span>
            </div>
          </div>
          <div className='flex mt-2 sm:mt-0 justify-between'>
            <div className='flex bg-secondary-100 rounded mr-[10px]'>
              <span
                className={`font-exo2 ${promptTextSize} font-medium text-textPrimary-100 px-2 py-1`}
              >
                {`${evening?.medication ? `${evening.medication}%` : '-'} ${t('medication')}`}
              </span>
            </div>
            <div className='flex bg-secondary-100 rounded mr-0 sm:mr-[10px]'>
              <span
                className={`font-exo2 ${promptTextSize} font-medium text-textPrimary-100 px-2 py-1`}
              >
                {`${evening?.activity ? `${evening.activity}%` : '-'} ${t('activity')}`}
              </span>
            </div>
          </div>
        </div>
        <span
          className={`font-exo2 font-normal ${timeTextSize} text-secondary-200 mt-2 self-end flex`}
        >
          {getDateFormattedFromString(
            evening?.recordTime ?? '',
            'HH:MM A',
            true,
          )}
        </span>
      </div>
    </div>
  );
};
