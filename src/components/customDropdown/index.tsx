import { CustomDropdownProps, Option } from '@/lib/models/customDropdown';
import Image from 'next/image';
import {
  blueTick,
  close,
  dropdownArrow,
  whiteTick,
} from '../../../public/assets/images';
import { useState, useRef, useEffect } from 'react';
import { Chip } from './chip';
import { SearchField } from '../searchField';
import { debounce } from 'lodash';
import { CircularProgress } from '@mui/material';

export const CustomDropdown = (props: CustomDropdownProps) => {
  const {
    width,
    borderRadius = 'rounded-lg',
    paddingHorizontal = 'px-4',
    height = 'h-12',
    multiselect = false,
    options = [],
    defaultValues = [],
    placeholder = '',
    hasIcon = false,
    hasClose = false,
    hasSearch = false,
    searchPlaceholder = '',
    onSelectOption,
    valueFontSize = 'text-base',
    label = '',
    disabled = false,
    disableOptions = false,
    onSearch,
    onLoadMoreData,
    paginationLoading = false,
    chipsBottomSpace = '',
    placeholderColor = 'text-textPrimary-100',
    showCount = false,
    errorMsg,
    isLoading = false,
    arrowSize = 'h-3 w-3',
    closeSize = 'h-6 w-6',
    isRequired = false,
  } = props || {};
  const [isFocused, setIsFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const [selectedValues, setSelectedValues] = useState<Option[]>([]);
  const [dropdownPosition, setDropdownPosition] = useState<'bottom' | 'top'>(
    'bottom',
  );

  useEffect(() => {
    setSelectedValues(defaultValues);
  }, [defaultValues.length]);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleScroll = (event: any) => {
    const bottom =
      event.target.scrollHeight - event.target.scrollTop - 20 <=
      event.target.clientHeight;
    if (bottom && !paginationLoading) {
      onLoadMoreData?.();
    }
  };

  const handleImageLoading = (val: boolean) => {
    setImageLoading(val);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsFocused(false);
      setIsOpen(false);
    }
  };

  const handleChange = (option: Option) => {
    let selectedOptions = [];

    if (!multiselect) {
      setIsOpen(false);
      setIsFocused(false);
      selectedOptions = [option];
    } else {
      const data = [...selectedValues];
      const ind = data.findIndex((e) => e.id === option.id);
      if (ind !== -1) {
        data.splice(ind, 1);
      } else {
        data.push(option);
      }
      selectedOptions = data;
    }

    setSelectedValues(selectedOptions);
    onSelectOption(selectedOptions);
  };

  const handleDropdownToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSearch?.('');

    if (disabled) {
      return;
    }

    const dropdownElement = dropdownRef.current;
    if (dropdownElement) {
      const rect = dropdownElement.getBoundingClientRect();
      const availableSpaceBottom = window.innerHeight - rect.bottom;

      if (availableSpaceBottom < 400) {
        setDropdownPosition('top');
      } else {
        setDropdownPosition('bottom');
      }
    }

    setIsOpen(!isOpen);
    setIsFocused(!isFocused);
  };

  return (
    <div
      className='flex flex-col relative'
      ref={dropdownRef}
    >
      <div
        tabIndex={0}
        className={`flex ${width} ${borderRadius} ${paddingHorizontal} ${height} border-solid border-[1.5px] ${
          disabled ? 'cursor-not-allowed' : 'cursor-pointer'
        } ${
          !!errorMsg
            ? 'border-red-500'
            : isFocused || selectedValues.length
              ? !!errorMsg
                ? 'border-red-500'
                : isFocused
                  ? 'border-blue-100'
                  : 'border-borderColor'
              : 'border-borderColor'
        } bg-secondary-500 items-center relative justify-between ${
          disabled ? 'opacity-50' : ''
        }`}
        onClick={handleDropdownToggle}
      >
        {!isOpen && !!label && (
          <span
            className={`absolute left-4 transition-all duration-100 ease-in-out font-exo2 text-base font-normal ${
              isFocused || selectedValues.length
                ? !!errorMsg
                  ? 'text-red-500'
                  : 'text-textPrimary-100/50'
                : 'text-textPrimary-100/50'
            } ${
              isFocused || selectedValues.length
                ? 'top-[-0.75rem] text-xs bg-white py-1 px-2 left-[6px]'
                : 'top-1/2 transform -translate-y-1/2'
            }`}
          >
            {label}
            {isRequired && (
              <span className={`text-red-100 ${valueFontSize} ml-1`}>*</span>
            )}
          </span>
        )}
        {!!placeholder && selectedValues.length === 0 && (
          <span
            className={`font-exo2 ${valueFontSize} font-normal ${placeholderColor}`}
          >
            {placeholder}
            {isRequired && (
              <span className={`text-red-100 ${valueFontSize} ml-1`}>*</span>
            )}
          </span>
        )}
        {multiselect ? (
          showCount && selectedValues.length > 0 ? (
            <span
              className={`font-exo2 font-normal text-textPrimary-100 ${valueFontSize}`}
            >
              {selectedValues.length}
            </span>
          ) : (
            <div className='flex items-center flex-wrap pr-10'>
              {selectedValues.map((e) => (
                <div
                  key={e.id}
                  className={`mr-2 ${chipsBottomSpace}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Chip
                    label={e.label}
                    id={e.id}
                    icon={e.icon}
                    hasWarning={e.hasWarning}
                    onRemove={() => {
                      const data = [...selectedValues];
                      const ind = selectedValues.findIndex(
                        (ele) => ele.id === e.id,
                      );
                      data.splice(ind, 1);
                      setSelectedValues(data);
                      onSelectOption(data);
                    }}
                  />
                </div>
              ))}
            </div>
          )
        ) : selectedValues.length ? (
          <span
            className={`font-exo2 font-normal text-textPrimary-100 ${valueFontSize} line-clamp-1`}
          >
            {selectedValues[0].label}
          </span>
        ) : null}
        <div className='absolute right-2 flex items-center'>
          <Image
            src={dropdownArrow}
            alt='dropdownArrow'
            className={`${arrowSize} ${
              disabled ? 'cursor-not-allowed' : 'cursor-pointer'
            } transform ${isOpen ? 'rotate-180' : 'rotate-0'}`}
            onClick={handleDropdownToggle}
          />
          {selectedValues.length > 0 && hasClose && (
            <Image
              className={`${closeSize} cursor-pointer ml-2`}
              src={close}
              alt='close'
              onClick={(e) => {
                e.stopPropagation();
                setSelectedValues([]);
                onSelectOption([]);
              }}
            />
          )}
        </div>
      </div>
      {isOpen && (
        <div
          onScroll={handleScroll}
          className={`flex flex-col bg-white w-full shadow-md rounded-lg absolute z-[1000] px-2 pt-2 max-h-[200px] overflow-scroll ${
            dropdownPosition === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
          }`}
        >
          {hasSearch && (
            <SearchField
              onChange={debounce((value) => onSearch?.(value), 300)}
              className='rounded-lg h-8 mb-2'
              placeholder={searchPlaceholder}
            />
          )}
          {isLoading ? (
            <div className='w-full h-[200px] flex items-center justify-center bg-white'>
              <CircularProgress />
            </div>
          ) : (
            options.map((option, ind) => {
              const { id, label, icon, hasWarning } = option || {};
              const isSelected = selectedValues.find((e) => e.id === id);

              return (
                <div
                  key={id}
                  className={`flex flex-row px-3 ${
                    ind === options.length - 1 ? 'mb-1' : 'mb-4'
                  } ${disableOptions ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  onClick={() => !disableOptions && handleChange(option)}
                >
                  {hasIcon && (
                    <div className='flex items-center justify-center w-8 h-8 mr-2'>
                      <Image
                        src={icon ?? dropdownArrow}
                        alt={label}
                        width={32}
                        height={32}
                        onLoadingComplete={() => handleImageLoading(false)}
                      />
                    </div>
                  )}
                  <div className='flex-grow'>
                    <span className='font-exo2 font-normal text-base'>
                      {label}
                    </span>
                  </div>
                  <div className='flex items-center'>
                    {multiselect && (
                      <Image
                        src={isSelected ? blueTick : whiteTick}
                        alt='checkbox'
                        className='h-4 w-4'
                      />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
