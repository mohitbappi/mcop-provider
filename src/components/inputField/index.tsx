import { InputFieldProps } from '@/lib/models/inputField';
import AppColors from '@/lib/theme/appColors';
import { TextField } from '@mui/material';
import Image from 'next/image';
import { eyeClose, eyeOpen, flag } from '../../../public/assets/images';
import { useState } from 'react';
import { FieldValues } from 'react-hook-form';

export const InputField = <T extends FieldValues>(
  props: InputFieldProps<T>,
) => {
  const {
    label,
    placeholder,
    onChange,
    errorMsg,
    value,
    type = 'text',
    isPhoneField = false,
    disabled = false,
    multiline = false,
    maxLength = 100,
    register,
    name,
    helperText = '',
    size = 'small',
    success = false,
    onSubmit,
    width,
    hasError = false,
    startAdornment,
    endAdornment,
    borderRadius = 'rounded-lg',
    height = 'h-12',
    fontSize = 'text-base',
    minLength = 2,
    isRequired = false
  } = props || {};
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleKeyDown = (e: any) => {
    if (e?.key === 'Enter') {
      onSubmit?.();
    }
  };

  const styles = {
    '& .MuiOutlinedInput-root': {
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: '1px',
        borderColor:
          !!errorMsg || hasError
            ? AppColors.red
            : success
              ? AppColors.green
              : AppColors.borderColor,
      },
      '&.Mui-focused': {
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor:
            !!errorMsg || hasError
              ? AppColors.red
              : disabled
                ? AppColors.borderColor
                : success
                  ? AppColors.green
                  : AppColors.blue,
          borderWidth: '1px',
        },
      },
      '&:hover:not(.Mui-focused)': {
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor:
            !!errorMsg || hasError
              ? AppColors.red
              : disabled
                ? AppColors.borderColor
                : success
                  ? AppColors.green
                  : AppColors.blue,
          borderWidth: '1px',
        },
      },
    },
  };

  const handleKeyPress = (event: any) => {
    const regex = /[0-9]+/g;
    if (!regex.test(event.key)) {
      event.preventDefault();
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <div
      className='flex flex-col text-lg'
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <TextField
        value={value}
        type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
        label={label}
        disabled={disabled}
        size={size}
        multiline={multiline}
        placeholder={placeholder}
        required={isRequired}
        sx={styles}
        onKeyPress={isPhoneField ? handleKeyPress : () => {}}
        onKeyDown={handleKeyDown}
        InputLabelProps={{
          sx: {".MuiInputLabel-asterisk": {color: "red"}},
          className: `font-exo2 font-normal ${isFocused || value ? 'bg-white py-1 px-2' : 'mt-[3px]'} ${isFocused || value ? (errorMsg || hasError ? 'text-red-500' : success ? 'text-green-100' : isFocused ? 'text-blue-100' : 'text-textPrimary-100/50') : 'text-textPrimary-100/50'}`,
        }}
        inputProps={{
          className: `${multiline && 'flex self-start mt-1'} font-exo2 ${fontSize} font-normal text-textPrimary-100 ${disabled ? 'cursor-not-allowed' : ''}`,
          maxLength: isPhoneField ? 10 : maxLength,
          minLength,
          inputMode: isPhoneField ? 'numeric' : 'text',
        }}
        InputProps={{
          className: `${multiline ? 'min-h-[111px]' : size === 'small' ? height : 'h-16'} ${borderRadius} ${disabled ? 'bg-secondary-600' : 'bg-secondary-500'} ${width}`,
          startAdornment: startAdornment ? (
            startAdornment
          ) : isPhoneField ? (
            <div className='flex flex-row items-center'>
              <Image
                src={flag}
                alt='flag'
              />
              <div className='h-7 bg-borderColor w-[1px] mt-1.5 ml-2' />
              <div className='mr-2 h-8 pl-2 flex items-center justify-center'>
                <span className='font-exo2 font-normal text-base text-textPrimary-100/50'>
                  +1
                </span>
              </div>
            </div>
          ) : null,
          endAdornment: endAdornment ? (
            endAdornment
          ) : type === 'password' ? (
            <Image
              src={showPassword ? eyeOpen : eyeClose}
              alt='eye'
              className='cursor-pointer'
              onClick={() => setShowPassword(!showPassword)}
            />
          ) : null,
        }}
        onChange={(e) => {
          let val = e.target.value;
          if (isPhoneField) {
            val.replace(/\D/g, '');
          }

          onChange(val);
        }}
        {...register?.(name as any)}
      />
      {!!errorMsg && (
        <span className='mt-1 text-xs text-red-500 font-normal font-exo2'>
          {errorMsg}
        </span>
      )}
      {!!helperText && (
        <span className='mt-1 text-xs text-green-100 font-normal font-exo2'>
          {helperText}
        </span>
      )}
    </div>
  );
};
