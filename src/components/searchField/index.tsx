import AppColors from '@/lib/theme/appColors';
import { TextField } from '@mui/material';
import Image from 'next/image';
import { arrowGrey, homeIcSearch, close } from '../../../public/assets/images';
import { SearchFieldProps } from '@/lib/models/searchField';

const SearchField = ({
  label,
  placeholder,
  onChange,
  type = 'text',
  className,
  totalCount = 0,
  currentCount = 0,
  hasMultiSearch = false,
  onClearText,
  value,
  onTapNext,
  onTapPrevious,
}: SearchFieldProps) => {
  const styles = {
    '& .MuiOutlinedInput-root': {
      '& .MuiOutlinedInput-notchedOutline': {
        borderWidth: '1px',
        borderColor: AppColors.borderColor,
      },
      '&.Mui-focused': {
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: AppColors.blue,
          borderWidth: '1px',
        },
      },
      '&:hover:not(.Mui-focused)': {
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: AppColors.blue,
          borderWidth: '1px',
        },
      },
    },
  };

  return (
    <TextField
      type={type}
      value={value}
      label={label}
      placeholder={placeholder}
      sx={styles}
      className={'xs:w-full'}
      InputLabelProps={{
        className: 'font-exo2 font-normal text-textPrimary-100/50 mt-[3px]',
      }}
      inputProps={{
        className: `font-exo2 text-base text-textPrimary-100 placeholder:text-textPrimary-100
        placeholder:opacity-100 placeholder:font-normal xs:placeholder:text-xs font-medium`,
        maxLength: 100,
        inputMode: 'text',
      }}
      InputProps={{
        className: `${className} bg-secondary-500`,
        startAdornment: (
          <Image
            className='mr-3 h-6 w-6'
            src={homeIcSearch}
            alt='homeIcSearch'
          />
        ),
        endAdornment: hasMultiSearch && (
          <div className='flex items-center ml-1'>
            <span className='font-exo2 font-semibold text-base text-textSecondary-100 w-16'>{`${currentCount + 1} of ${totalCount}`}</span>
            <Image
              src={arrowGrey}
              alt='arrowGrey'
              className={`ml-2 transform rotate-180 cursor-pointer ${currentCount <= 0 && 'opacity-50'}`}
              onClick={currentCount <= 0 ? () => {} : onTapNext}
            />
            <Image
              src={arrowGrey}
              alt='arrowGrey'
              className={`ml-2 cursor-pointer ${(currentCount === totalCount || totalCount === 0) && 'opacity-50'}`}
              onClick={
                currentCount === totalCount || totalCount === 0
                  ? () => {}
                  : onTapPrevious
              }
            />
            <Image
              src={close}
              alt='close'
              className='ml-2 cursor-pointer'
              onClick={onClearText}
            />
          </div>
        ),
      }}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export { SearchField };
