'use client';

import { Slider } from '@/components/slider';
import { DynamicSliderProps } from '@/lib/models/filter';
import { useTranslations } from 'next-intl';
import React from 'react';

export const DynamicSlider = ({
  keyProp,
  label,
  subTitle,
  value,
  onChange,
  options,
  showPlus = false,
}: DynamicSliderProps) => {
  const t = useTranslations();
  return (
    <div
      className='pl-8 py-5 space-y-3 border-b border-r-0 border-t-0 border-l-0 border-solid border-borderColor'
      key={keyProp}
    >
      <span className='font-exo2 text-base font-medium text-textPrimary-100'>
        {t(label)}
      </span>
      <div className='flex flex-col w-[280px]'>
        <Slider
          value={value}
          keyProp={keyProp}
          onChange={onChange}
          options={options}
          showPlus={showPlus}
        />
        <div className='flex w-full justify-between'>
          <span className='font-exo2 text-base font-medium text-textSecondary-100'>
            {options[0]}
          </span>
          <span className='font-exo2 text-base font-medium text-textSecondary-100'>
            {options[1] === 60 ? '60+' : options[1]}
          </span>
        </div>
      </div>
      {subTitle && (
        <span className='font-exo2 text-base font-normal text-textSecondary-100'>
          {options[0]}-{options[1]} {subTitle}
        </span>
      )}
    </div>
  );
};
