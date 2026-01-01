import { DatePickerProps } from '@/lib/models/datePicker';
import AppColors from '@/lib/theme/appColors';
import { FormControl } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker as Picker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
import dayjs, { Dayjs } from 'dayjs';
import { calendar } from '../../../public/assets/images';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export const DatePicker = (props: DatePickerProps) => {
  const {
    label,
    maxDate = dayjs(),
    minDate = dayjs('1970-01-01'),
    errorMsg,
    format = 'YYYY-MM-DD',
    onChangeDate,
    disabled = false,
    defaultValue = null,
    width="",
    height = 'h-12',
    rounded= 'rounded-lg',
    isRequired=false
  } = props || {};
  const autocompleteRef = useRef<HTMLDivElement | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [date, setDate] = useState<Dayjs | null>(null);

  useEffect(() => {
    setDate(defaultValue);
  }, [defaultValue]);

  const styles = {
    '& .MuiOutlinedInput-root': {
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: '1px',
        borderColor: !!errorMsg ? AppColors.red : AppColors.borderColor,
      },
      '&.Mui-focused': {
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: !!errorMsg
            ? AppColors.red
            : disabled
              ? AppColors.borderColor
              : AppColors.blue,
          borderWidth: '1px',
        },
      },
      '&:hover:not(.Mui-focused)': {
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: !!errorMsg
            ? AppColors.red
            : disabled
              ? AppColors.borderColor
              : AppColors.blue,
          borderWidth: '1px',
        },
      },
    },
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className='flex flex-col'>
        <FormControl
          variant='outlined'
          fullWidth
        >
          <Picker
            onOpen={handleFocus}
            onClose={handleBlur}
            ref={autocompleteRef}
            value={defaultValue}
            disabled={disabled}
            label={label}
            maxDate={maxDate}
            minDate={minDate}
            className='font-exo2'
            format='DD-MM-YYYY'
            onChange={(date) => {
              //allowing future dates for date of surgery
              // if (dayjs(date) > dayjs() || dayjs(date) < minDate) {
              //   onChangeDate('');
              //   setDate(null);
              //   return;
              // }

              onChangeDate(
                dayjs(date).isValid() ? date?.format(format) ?? '' : '',
              );
              setDate(dayjs(date).isValid() ? date ?? null : null);
            }}
            slotProps={{
              textField: {
                onFocus: handleFocus,
                onBlur: handleBlur,
                sx: styles,
                size: 'small',
                required: isRequired,
                InputLabelProps: {
                  sx: {".MuiInputLabel-asterisk": {color: "red"}},
                  className: `${isFocused || date ? 'bg-white py-1 px-2' : 'mt-[3px]'} ${isFocused || date ? (!!errorMsg ? 'text-red-500' : isFocused ? 'text-blue-100' : 'text-textPrimary-100/50') : 'text-textPrimary-100/50'} font-exo2 font-normal`,
                },
                inputProps: {
                  className:
                    'font-exo2 text-base font-normal text-textPrimary-100',
                },
                InputProps: {
                  className: `${height} ${rounded} ${width} ${disabled ? 'bg-secondary-600' : 'bg-secondary-500'}`,
                },
              },
            }}
          />
          {!!errorMsg && (
            <span className='mt-1 text-xs text-red-500 font-normal font-exo2'>
              {errorMsg}
            </span>
          )}
        </FormControl>
      </div>
    </LocalizationProvider>
  );
};
