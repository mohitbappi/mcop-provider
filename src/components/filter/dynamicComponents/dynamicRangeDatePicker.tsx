'use client';
import React from 'react';
import { DatePicker } from '@/components/datePicker';
import { useTranslations } from 'next-intl';
import { DynamicRangeDatePickerProps } from '@/lib/models/filter';
import dayjs from 'dayjs';

export const DynamicRangeDatePicker = ({
  keyProp,
  label,
  onDateChange,
  value,
}: DynamicRangeDatePickerProps) => {
  const t = useTranslations();

  const [fromDate, toDate] = (value?.surgeryDate || []) as [string?, string?];

  return (
    <div
      className='px-8 py-5 space-y-3 border-b border-t-0 border-l-0 border-r-0 border-solid border-borderColor'
      key={keyProp}
    >
      <span className='font-exo2 text-base font-medium text-textPrimary-100'>
        {t(label)}
      </span>
      <div className='flex space-x-4 items-center'>
        <DatePicker
          label='From'
          onChangeDate={(date) =>
            onDateChange([date, date])
          }
          defaultValue={
            fromDate ? dayjs(fromDate) : null
          }
        />
        <DatePicker
          label='To'
          onChangeDate={(date) =>
            onDateChange([fromDate, date])
          }
          defaultValue={toDate ? dayjs(toDate) : null}
          minDate={dayjs(fromDate)}
          disabled={!fromDate}
        />
      </div>
    </div>
  );
};
