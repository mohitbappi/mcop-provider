import {
  DynamicCheckboxGroup,
  DynamicColumnSelector,
  DynamicSelect,
  DynamicSlider,
} from '@/components/filter/dynamicComponents';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { ValuesType } from '@/lib/models/dropdown';
import { FilterPaneProps } from '@/lib/models/filter';
import { FilterTypes } from '@/utils/enums';
import { getMaxSelectColumn } from '@/utils/helpers';
import { DynamicRangeDatePicker } from './dynamicComponents/dynamicRangeDatePicker';
import { DynamicTitleBlock } from './dynamicComponents/dynamicTitleBlock';

export const FilterPane = ({
  paneItems,
  currentTab,
  profileState,
  column,
  handleCheckboxChange,
  handleSliderChange,
  handleDateRangePickerChange,
  trackedState,
  handleColumnSelect,
  handleSelectChange,
  isArchivedView,
}: FilterPaneProps) => {
  const { isMobile } = useIsMobile();

  return (
    <div className='w-full'>
      {paneItems.map((filterItem, index) => {
        if (filterItem?.hideFor?.includes(profileState)) return null;
        if (filterItem.type === FilterTypes.titleBlock && !isMobile) {
          return (
            <DynamicTitleBlock
              key={index}
              label={filterItem.label}
            />
          );
        } else if (filterItem.type === FilterTypes.slider) {
          const sliderValue = trackedState?.[filterItem.key];
          const lastVal = (sliderValue as Record<any, any>)?.[1];

          return (
            <DynamicSlider
              key={index}
              keyProp={index}
              label={filterItem.label}
              subTitle={filterItem?.subTitle}
              value={sliderValue as Array<number>}
              showPlus={lastVal === 60}
              onChange={handleSliderChange(filterItem.key)}
              options={filterItem?.options as Array<number>}
            />
          );
        } else if (filterItem.type === FilterTypes.checkboxGroup) {
          const selectOptions =
            (trackedState?.[filterItem.key] as Array<string>) ?? [];
          return (
            <DynamicCheckboxGroup
              key={index}
              label={filterItem.label}
              options={(filterItem.options as Array<string>) ?? []}
              selectedOptions={selectOptions}
              onChange={handleCheckboxChange(filterItem.key)}
            />
          );
        } else if (filterItem.type === FilterTypes.columnSelector) {
          return (
            <DynamicColumnSelector
              maxSelect={getMaxSelectColumn(isArchivedView)[currentTab]}
              columnVisibility={trackedState?.columnVisibility ?? {}}
              label={filterItem.label}
              key={index}
              keyProp={index}
              column={column}
              onChange={handleColumnSelect}
            />
          );
        } else if (filterItem.type === FilterTypes.select) {
          return (
            <DynamicSelect
              key={index}
              label={filterItem.label}
              placeholder={(filterItem?.placeholder as string) ?? ''}
              keyProp={filterItem.key}
              selectedValues={trackedState?.surgeon as ValuesType}
              onChange={handleSelectChange(filterItem.key)}
            />
          );
        } else if (filterItem.type === FilterTypes.rangeDatePicker) {
          return (
            <DynamicRangeDatePicker
              label={filterItem.label}
              keyProp={filterItem.key}
              onDateChange={handleDateRangePickerChange(filterItem.key)}
              value={filterItem.value}
            />
          );
        }

        return null;
      })}
    </div>
  );
};
