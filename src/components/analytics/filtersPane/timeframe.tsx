import { useTranslations } from 'next-intl';
import { CustomDateRangePicker } from '@/components/dateRangePicker';
import { useState } from 'react';
import { FilterContainer } from './filterContainer';
import { TimeFrameProps } from '@/lib/models/timeFrame';

export const TimeFrame = (props: TimeFrameProps) => {
  const { onSetDate, filter } = props || {};
  const t = useTranslations();
  const [inFocus, setInFocus] = useState(false);

  return (
    <FilterContainer
      title={t('timeframe')}
      hasListTooltip
      inFocus={inFocus}
    >
      <CustomDateRangePicker
        onSetDate={onSetDate}
        isClear={false}
        placeholder={t('duration')}
        setFocus={setInFocus}
        width='mx:w-[264px]'
        defaultValue={
          filter.duration.length
            ? {
                startDate: new Date(filter.duration[0]),
                endDate: new Date(filter.duration[1]),
              }
            : null
        }
      />
    </FilterContainer>
  );
};
