import { useTranslations } from 'next-intl';
import { FilterContainer } from './filterContainer';
import { useState } from 'react';
import { getPatientStatsOptions } from '@/utils/analyticsUtils';
import { CustomDropdown } from '@/components/customDropdown';
import { ReportingStatsProps } from '@/lib/models/reportingStats';
import { AnalyticsFilterType } from '@/utils/enums';
import { Option } from '@/lib/models/customDropdown';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';

export const ReportingStats = (props: ReportingStatsProps) => {
  const { filter, handleChange, disableOptions } = props || {};
  const t = useTranslations();
  const [inFocus, setInFocus] = useState(false);
  const { isMobile } = useIsMobile();

  return (
    <FilterContainer
      title={t('reportingStats')}
      inFocus={inFocus}
    >
      <div
        className='flex items-center'
        onFocus={() => setInFocus(true)}
        onBlur={() => setInFocus(false)}
      >
        <CustomDropdown
          placeholder={t('dailyPatientStats')}
          defaultValues={filter.dailyPatientStats}
          options={getPatientStatsOptions(t)}
          disableOptions={disableOptions}
          onSelectOption={(value: Option[]) =>
            handleChange(AnalyticsFilterType.dailyPatientStats, value)
          }
          multiselect
          borderRadius='rounded-[36px]'
          width='min-w-[160px]'
          height='h-[33px]'
          valueFontSize='text-sm xs:text-[0.8rem]'
          paddingHorizontal='px-2'
          hasClose
          showCount={isMobile}
          arrowSize='sm:h-3 sm:w-3 h-[14px] w-[14px]'
          closeSize='sm:h-6 sm:w-6 h-5 w-5'
        />
      </div>
    </FilterContainer>
  );
};
