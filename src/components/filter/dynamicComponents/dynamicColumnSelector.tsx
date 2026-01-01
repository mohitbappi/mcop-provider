'use client';

import React, { useEffect, useState } from 'react';
import { Checkbox } from '@/components/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import { useTranslations } from 'next-intl';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import {
  DynamicColumnSelectorProps,
  FilterSliceModel,
} from '@/lib/models/filter';
import { StoreType } from '@/lib/redux/store';
import { useSelector } from 'react-redux';

export const DynamicColumnSelector = ({
  label,
  keyProp,
  column,
  onChange,
  columnVisibility,
  maxSelect,
}: DynamicColumnSelectorProps) => {
  const t = useTranslations();
  const { isMobile } = useIsMobile();
  const [selectedCount, setSelectedCount] = useState<number>(0);
  const { trackedState } = useSelector<StoreType, FilterSliceModel>(
    (state) => state.filterReducer,
  );
  const trackedColumnVisibility = {
    ...columnVisibility,
    ...trackedState.columnVisibility,
  };

  useEffect(() => {
    setSelectedCount(
      Object?.values(trackedColumnVisibility)?.filter(
        (visibility) => visibility === true,
      )?.length ?? 0,
    );
  }, [trackedState.columnVisibility]);

  return (
    <div className='flex flex-col pl-8 py-5 space-y-4'>
      {!isMobile && (
        <span className='font-exo2 text-base font-semibold text-textPrimary-100'>
          {t(label)}
        </span>
      )}
      <div
        className='flex flex-col space-y-4 mr-20 border border-solid border-1 border-borderColor rounded-lg'
        key={keyProp}
      >
        <div className='flex justify-between items-center border border-solid py-4 px-6  border-t-0 border-r-0 border-l-0 border-b-1 border-borderColor'>
          <span className='font-exo2 text-base font-medium text-textPrimary-100'>
            {t('selected')}
          </span>
          <span className='font-exo2 text-blue-100 font-bold text-base'>
            {selectedCount}
          </span>
        </div>
        <div className='px-6'>
          <span className='font-exo2 text-xs font-medium text-textSecondary-100'>
            *{t('maxSelect')} {maxSelect}
          </span>
        </div>
        <div className='px-6 pb-4 space-y-4 overflow-auto'>
          {column?.map(({ id, header, enableHiding }: ColumnDef<any>) => {
            if (id && header) {
              const isChecked = trackedColumnVisibility?.[id] === true;
              const isDisabled = !isChecked && selectedCount >= maxSelect;

              return (
                <Checkbox
                  key={id}
                  label={header.toString()}
                  disabled={enableHiding === false || isDisabled}
                  checked={enableHiding === false || isChecked}
                  name={id}
                  onChange={(event) => onChange(event, !isChecked)}
                />
              );
            }
            return null; // To satisfy TypeScript about returning a value
          })}
        </div>
      </div>
    </div>
  );
};
