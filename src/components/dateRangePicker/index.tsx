import { DateRangePicker } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { useEffect, useState } from 'react';
import { InputField } from '../inputField';
import dayjs from 'dayjs';
import { DATE_FORMAT } from '@/utils/constants';
import { calendarGrey, close } from '../../../public/assets/images';
import Image from 'next/image';
import {
  CustomDateRangePickerProps,
  RangeData,
} from '@/lib/models/customDateRangePicker';
import AppColors from '@/lib/theme/appColors';
import locale from 'date-fns/locale/en-US';
import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';

export const CustomDateRangePicker = (props: CustomDateRangePickerProps) => {
  const {
    onSetDate,
    placeholder = '',
    isClear = false,
    width = 'w-[264px] lg:w-[270px] max-[400px]:w-[100%]',
    setFocus,
    defaultValue,
  } = props || {};
  const [hasDate, setHasDate] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();
  const [state, setState] = useState<RangeData[]>([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    },
  ]);

  useEffect(() => {
    if (defaultValue) {
      setHasDate(true);
      setState([
        {
          startDate: defaultValue.startDate,
          endDate: defaultValue.endDate,
          key: 'selection',
        },
      ]);
    } else {
      setHasDate(false);
      setState([
        {
          startDate: new Date(),
          endDate: new Date(),
          key: 'selection',
        },
      ]);
    }
  }, [defaultValue]);

  useEffect(() => {
    if (isClear) {
      setHasDate(false);
      setState([
        {
          startDate: new Date(),
          endDate: new Date(),
          key: 'selection',
        },
      ]);
      onSetDate?.(null, null);
    }
  }, [isClear]);

  return (
    <div
      className='flex flex-col'
      onFocus={() => setFocus?.(true)}
      onBlur={() => setFocus?.(false)}
    >
      <div onClick={() => setShowPicker(true)}>
        <InputField
          fontSize='text-sm'
          value={
            hasDate
              ? `${dayjs(state[0].startDate).format(
                  DATE_FORMAT,
                )} - ${dayjs(state[0].endDate).format(DATE_FORMAT)}`
              : placeholder
          }
          placeholder={placeholder}
          width={width}
          label={''}
          height='h-[33px]'
          onChange={function (val: string): void {
            throw new Error('Function not implemented.');
          }}
          borderRadius='rounded-[36px]'
          startAdornment={
            <Image
              className='mr-2'
              src={calendarGrey}
              alt='calendarGrey'
            />
          }
          endAdornment={
            hasDate && (
              <Image
                src={close}
                alt='close'
                onClick={(e) => {
                  e.preventDefault();
                  if (e.target === e.currentTarget) {
                    e.stopPropagation();
                    setHasDate(false);
                    setState([
                      {
                        startDate: new Date(),
                        endDate: new Date(),
                        key: 'selection',
                      },
                    ]);
                    onSetDate?.(null, null);
                  }
                }}
                className='cursor-pointer'
              />
            )
          }
        />
      </div>
      {showPicker && (
        <div
          onClick={(e) => {
            e.preventDefault();
            if (e.target === e.currentTarget) {
              e.stopPropagation();
              setShowPicker(false);
            }
          }}
          className='fixed top-0 left-0 right-0 bottom-0 w-full h-full bg-gray-700/30 z-[1000000000] items-center justify-center flex'
        >
          <div className='flex flex-col items-end bg-white pb-4 pr-4'>
            <Image
              src={close}
              onClick={() => setShowPicker(false)}
              alt='close'
              className='cursor-pointer my-2'
            />
            <DateRangePicker
              locale={locale}
              className='xs:w-screen sm:w-fit overflow-scroll'
              onChange={(item) => {
                const startDate = item.selection.startDate ?? new Date();
                const endDate = item.selection.endDate ?? new Date();

                setState([
                  {
                    startDate,
                    endDate,
                    key: item.selection.key ?? 'selection',
                  },
                ]);
                onSetDate?.(startDate, endDate);
                setHasDate(true);
              }}
              rangeColors={[AppColors.primary]}
              moveRangeOnFirstSelection={false}
              months={2}
              ranges={state as any}
              direction={isMobile || isTablet ? 'vertical' : 'horizontal'}
            />
          </div>
        </div>
      )}
    </div>
  );
};
