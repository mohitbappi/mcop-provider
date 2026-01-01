import AppColors from '@/lib/theme/appColors';
import { FormControl } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { TimePicker as Picker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
import dayjs from 'dayjs';
import { TimePickerProps } from '@/lib/models/timePicker';

export const TimePicker = (props: TimePickerProps) => {
  const {
    label,
    errorMsg,
    format = 'hh:mm A',
    onChangeTime,
    disabled = false,
    width,
    defaultValue,
  } = props || {};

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

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className='flex flex-col'>
        <FormControl
          variant='outlined'
          fullWidth
        >
          <Picker
            disabled={disabled}
            label={label}
            className='font-exo2'
            format='hh:mm A'
            defaultValue={defaultValue}
            onChange={(time) => {
              onChangeTime(
                dayjs(time).isValid() ? time?.format(format) ?? '' : '',
              );
            }}
            slotProps={{
              textField: {
                sx: styles,
                size: 'small',
                InputLabelProps: {
                  className:
                    'font-exo2 font-normal text-textPrimary-100/50 mt-[3px]',
                },
                inputProps: {
                  className:
                    'font-exo2 text-base font-normal text-textPrimary-100',
                },
                InputProps: {
                  className: `h-12 rounded-lg ${width}`,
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
