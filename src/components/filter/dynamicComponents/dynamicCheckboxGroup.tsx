'use client';
import React from 'react';
import { Checkbox } from '@/components/checkbox';
import { useTranslations } from 'next-intl';
import { DynamicCheckboxGroupProps } from '@/lib/models/filter';

export const DynamicCheckboxGroup = ({
  keyProp,
  label,
  options,
  selectedOptions,
  onChange,
}: DynamicCheckboxGroupProps) => {
  const t = useTranslations();

  // Determine if we need to use grid layout based on the number of options
  const isGrid = options.length > 3;
  const containerClass = isGrid
    ? 'grid grid-cols-1 sm:grid-cols-2 gap-2'
    : 'flex flex-wrap space-x-4 items-center';

  return (
    <div
      className='pl-8 py-5 space-y-3 border-b border-t-0 border-l-0 border-r-0 border-solid border-borderColor'
      key={keyProp}
    >
      <span className='font-exo2 text-base font-medium text-textPrimary-100'>
        {t(label)}
      </span>
      <div className={containerClass}>
        {options.map((option: string) => {
          return (
            <Checkbox
              key={option}
              onChange={onChange}
              name={option}
              checked={selectedOptions?.includes?.(option) ?? false}
              label={t(option)}
            />
          );
        })}
      </div>
    </div>
  );
};
