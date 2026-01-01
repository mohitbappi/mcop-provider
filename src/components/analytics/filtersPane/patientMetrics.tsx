import { useTranslations } from 'next-intl';
import { FilterContainer } from './filterContainer';
import { useState } from 'react';
import {
  getAgeOptions,
  getPatientStatusOptions,
  getSurgeryLocation,
  getSurgeryType,
} from '@/utils/analyticsUtils';
import { getGenders } from '@/utils/addUserUtils';
import { CustomDropdown } from '@/components/customDropdown';
import { AnalyticsFilterType } from '@/utils/enums';
import { PatientMetricsProps } from '@/lib/models/patientMetrics';
import { Option } from '@/lib/models/customDropdown';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';

export const PatientMetrics = (props: PatientMetricsProps) => {
  const { handleChange, filter } = props || {};
  const t = useTranslations();
  const [inFocus, setInFocus] = useState(false);
  const { isMobile } = useIsMobile();

  return (
    <FilterContainer
      title={t('patientMetrics')}
      hasListTooltip
      inFocus={inFocus}
    >
      <div
        className='flex items-center flex-wrap space-y-1 mt-0'
        onFocus={() => setInFocus(true)}
        onBlur={() => setInFocus(false)}
      >
        <div className='mt-1' />
        <CustomDropdown
          placeholder={t('patientStatus')}
          defaultValues={filter.patientStatus}
          options={getPatientStatusOptions(t)}
          onSelectOption={(value: Option[]) =>
            handleChange(AnalyticsFilterType.patientStatus, value)
          }
          borderRadius='rounded-[36px]'
          width='min-w-[150px]'
          height='h-[33px]'
          valueFontSize='text-sm xs:text-[0.8rem]'
          paddingHorizontal='px-2'
          hasClose
          arrowSize='sm:h-3 sm:w-3 h-[14px] w-[14px]'
          closeSize='sm:h-6 sm:w-6 h-5 w-5'
        />
        <div className='mr-2' />
        <CustomDropdown
          placeholder={t('gender')}
          defaultValues={filter.gender}
          options={getGenders(t)}
          onSelectOption={(value: Option[]) =>
            handleChange(AnalyticsFilterType.gender, value)
          }
          borderRadius='rounded-[36px]'
          width='min-w-[110px]'
          height='h-[33px]'
          valueFontSize='text-sm xs:text-[0.8rem]'
          paddingHorizontal='px-2'
          hasClose
          showCount={isMobile}
          multiselect
          arrowSize='sm:h-3 sm:w-3 h-[14px] w-[14px]'
          closeSize='sm:h-6 sm:w-6 h-5 w-5'
        />
        <div className='mr-2' />
        <CustomDropdown
          placeholder={t('age')}
          defaultValues={filter.age}
          options={getAgeOptions(t)}
          onSelectOption={(value: Option[]) =>
            handleChange(AnalyticsFilterType.age, value)
          }
          borderRadius='rounded-[36px]'
          width='min-w-[110px]'
          height='min-h-[33px]'
          valueFontSize='text-sm xs:text-[0.8rem]'
          paddingHorizontal='px-2'
          showCount={isMobile}
          hasClose
          multiselect
          arrowSize='sm:h-3 sm:w-3 h-[14px] w-[14px]'
          closeSize='sm:h-6 sm:w-6 h-5 w-5'
        />
        <div className='mr-2' />
        <CustomDropdown
          placeholder={t('surgeryType')}
          defaultValues={filter.surgeryType}
          options={getSurgeryType(t)}
          onSelectOption={(value: Option[]) => {
            handleChange(AnalyticsFilterType.surgeryType, value);
            handleChange(AnalyticsFilterType.surgeryLocation, []);
          }}
          borderRadius='rounded-[36px]'
          width='min-w-[120px]'
          height='h-[33px]'
          valueFontSize='text-sm xs:text-[0.8rem]'
          paddingHorizontal='px-2'
          hasClose
          arrowSize='sm:h-3 sm:w-3 h-[14px] w-[14px]'
          closeSize='sm:h-6 sm:w-6 h-5 w-5'
        />
        <div className='mr-2' />
        <CustomDropdown
          placeholder={t('surgeryLocation')}
          options={getSurgeryLocation(t, filter.surgeryType?.[0]?.id)}
          defaultValues={filter.surgeryLocation}
          onSelectOption={(value: Option[]) =>
            handleChange(AnalyticsFilterType.surgeryLocation, value)
          }
          borderRadius='rounded-[36px]'
          width='min-w-[100px]'
          height='h-[33px]'
          valueFontSize='text-sm xs:text-[0.8rem]'
          paddingHorizontal='px-2'
          hasClose
          multiselect
          showCount={isMobile}
          disabled={!filter.surgeryType?.[0]?.id}
          arrowSize='sm:h-3 sm:w-3 h-[14px] w-[14px]'
          closeSize='sm:h-6 sm:w-6 h-5 w-5'
        />
      </div>
    </FilterContainer>
  );
};
