import {
  Autocomplete,
  AutocompleteRenderOptionState,
  CircularProgress,
  FilterOptionsState,
  List,
  ListSubheader,
  TextField,
} from '@mui/material';
import Image from 'next/image';
import {
  blueTick,
  dropdownArrow,
  icClose,
  whiteTick,
} from '../../../public/assets/images';
import AppColors from '@/lib/theme/appColors';
import { DropdownProps, Option, ValuesType } from '@/lib/models/dropdown';
import { useEffect, useRef, useState } from 'react';
import { debounce } from 'lodash';
import { useTranslations } from 'next-intl';

export const Dropdown = (props: DropdownProps) => {
  const {
    label,
    options,
    placeholder,
    errorMsg,
    hasIcon = false,
    multiple = false,
    hasSearch = false,
    onSelectOption,
    disabled = false,
    onClickDropdown,
    loading,
    paginationLoading = false,
    onLoadMoreData,
    hasPagination = false,
    onSearch,
    hasGroup = false,
    selectedValues,
    onHitEnter,
    limitTags = 4,
    hasArrow = true,
  } = props || {};
  const [imageLoading, setImageLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const autocompleteRef = useRef<HTMLDivElement | null>(null);
  const selectionRef = useRef(false);
  const [isFocused, setIsFocused] = useState(false);
  const t = useTranslations();

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const styles = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px',
      backgroundColor: disabled ? AppColors.lightGray : AppColors.gray,
      '& .MuiInputBase-input': {
        minHeight: '37px',
        boxSizing: 'border-box',
      },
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

  const handleImageLoading = (val: boolean) => {
    setImageLoading(val);
  };

  const filterOptions = (
    options: Option[],
    state: FilterOptionsState<Option>,
  ) => {
    if (hasSearch) {
      return options.filter((option) =>
        state.inputValue.length > 0
          ? option.label.toLowerCase().includes(state.inputValue.toLowerCase())
          : option,
      );
    } else {
      return options.filter((option) => option);
    }
  };

  const handleScroll = (event: any) => {
    const bottom =
      event.target.scrollHeight - event.target.scrollTop - 20 <=
      event.target.clientHeight;
    if (bottom && !paginationLoading && hasPagination) {
      onLoadMoreData?.();
    }
  };

  const handleClickOutside = (event: any) => {
    if (
      autocompleteRef.current &&
      !autocompleteRef.current?.contains(event.target as Node) &&
      !selectionRef.current
    ) {
      setOpen(false);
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
      className='flex flex-col'
      ref={multiple ? autocompleteRef : null}
      onMouseDown={() => {
        selectionRef.current = true;
      }}
      onMouseUp={() => {
        setTimeout(() => {
          selectionRef.current = false;
        }, 0);
      }}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <Autocomplete
        multiple={multiple}
        value={selectedValues}
        size='small'
        isOptionEqualToValue={(option, value) => option.id === value.id}
        options={options}
        open={open}
        onClose={() => (multiple ? {} : setOpen(false))}
        onOpen={() => setOpen(true)}
        disableClearable={!multiple}
        disabled={disabled}
        filterOptions={filterOptions}
        onChange={(_event: any, newValue: ValuesType) => {
          onSelectOption(newValue);
        }}
        loading={loading}
        ListboxProps={{ className: 'bg-white shadow-xl' }}
        PaperComponent={({ children }) =>
          loading ? (
            <div className='flex justify-center items-center h-[100px] shadow-md bg-white rounded-lg'>
              <CircularProgress size={30} />
            </div>
          ) : options.length > 0 ? (
            <div className='pt-1 pb-2'>{children}</div>
          ) : (
            <div className='bg-white w-full flex rounded-lg mt-1 shadow-md h-20 items-center justify-center'>
              <span className='font-medium text-textPrimary-100 text-sm'>
                {t('noOptions')}
              </span>
            </div>
          )
        }
        groupBy={(option) =>
          hasGroup ? option.label.charAt(0).toUpperCase() : ''
        }
        ListboxComponent={(props) => (
          <div className='flex flex-col relative'>
            <List
              {...props}
              sx={{ borderRadius: '8px' }}
              onScroll={hasPagination ? handleScroll : () => {}}
            >
              {props.children}
            </List>
            {paginationLoading && (
              <div className='flex items-center justify-center p-1 bg-white w-full absolute bottom-0 left-0 right-0'>
                <CircularProgress size={20} />
              </div>
            )}
          </div>
        )}
        renderGroup={(params) =>
          hasGroup
            ? [
                <ListSubheader
                  className='bg-recovery-gradient z-50 font-bold font-exo2 text-sm text-white mb-2 py-0.5'
                  key={params.key}
                >
                  {params.group}
                </ListSubheader>,
                params.children,
              ]
            : [params.children]
        }
        onInputChange={debounce((e) => onSearch?.(e?.target?.value), 300)}
        limitTags={limitTags}
        renderInput={(params) => (
          <TextField
            {...params}
            InputLabelProps={{
              ...params.InputLabelProps,
              className: `${isFocused || (selectedValues as any)?.id ? 'bg-white py-1 px-2' : 'mt-[3px]'} ${isFocused || (selectedValues as any)?.id ? (!!errorMsg ? 'text-red-500' : isFocused ? 'text-blue-100' : 'text-textPrimary-100/50') : 'text-textPrimary-100/50'} font-exo2 font-normal`,
            }}
            inputProps={{
              ...params.inputProps,
              className: `font-exo2 text-base font-normal text-textPrimary-100 xs:placeholder:text-xs`,
            }}
            onClick={onClickDropdown}
            onKeyDown={(e: any) => {
              if (e?.key === 'Enter') {
                e.preventDefault();
                onHitEnter?.(e?.target?.value);
              }
            }}
            size='small'
            variant='outlined'
            label={label}
            placeholder={placeholder}
            sx={styles}
            className='font-exo2'
          />
        )}
        renderOption={(
          props: object,
          option: Option,
          state: AutocompleteRenderOptionState,
        ) => (
          <div
            {...props}
            key={option.id}
            className='flex flex-row px-5 mb-4 cursor-pointer items-center'
          >
            {hasIcon &&
              ((option.icon?.length ?? 0) > 0 ? (
                <div className='mr-4 relative'>
                  {imageLoading && (
                    <div className='w-7 h-7 rounded-full bg-textSecondary-100/30' />
                  )}
                  <div className='w-7 h-7 rounded-full overflow-hidden'>
                    <Image
                      src={option?.icon ?? ''}
                      alt='icon'
                      onLoad={() => handleImageLoading(false)}
                      style={{
                        display: imageLoading ? 'hidden' : 'block rounded-full',
                      }}
                      width={imageLoading ? 0 : 28}
                      height={imageLoading ? 0 : 28}
                    />
                  </div>
                  {state.selected && (
                    <div className='absolute top-0 z-30 bg-blue-100/50 h-7 w-7 rounded-full items-center justify-center flex'>
                      <Image
                        src={whiteTick}
                        alt='whiteTick'
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className='relative'>
                  <div className='w-7 h-7 rounded-full bg-textSecondary-100/30 mr-4 relative' />
                  {state.selected && (
                    <div className='absolute top-0 z-30 bg-blue-100/30 h-7 w-7 rounded-full items-center justify-center flex'>
                      <Image
                        src={whiteTick}
                        alt='whiteTick'
                      />
                    </div>
                  )}
                </div>
              ))}
            <div className='flex justify-between items-center flex-1'>
              <span
                className={`${state.selected ? 'text-blue-100' : 'text-textPrimary-100'} ${state.selected ? 'font-semibold' : 'font-normal'} font-exo2 text-sm`}
              >
                {option?.label}
              </span>
              {state.selected && !hasIcon && (
                <Image
                  src={blueTick}
                  alt='blueTick'
                />
              )}
            </div>
          </div>
        )}
        popupIcon={
          hasArrow && (
            <Image
              src={dropdownArrow}
              alt='dropdownArrow'
              className='cursor-pointer'
              onClick={() => setOpen(false)}
            />
          )
        }
        clearIcon={null}
        getLimitTagsText={(more: number) => (
          <span className='text-textSecondary-100 font-exo2 text-base font-medium'>
            +{more}
          </span>
        )}
        ChipProps={{
          deleteIcon: (
            <Image
              src={icClose}
              alt='icClose'
              height={16}
              width={16}
            />
          ),
          className: `bg-textSecondary-100/5 mt-2 mr-1 border-solid border border-borderColor text-textPrimary-100 font-exo2 font-normal text-xs rounded-lg`,
        }}
      />
      {!!errorMsg && (
        <span className='mt-1 text-xs text-red-500 font-normal font-exo2'>
          {errorMsg}
        </span>
      )}
    </div>
  );
};
