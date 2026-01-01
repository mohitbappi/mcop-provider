import { useState, MouseEvent, useEffect } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Button } from '@/components/button';
import Image from 'next/image';
import { homeIcSingleArrow } from '../../../public/assets/images';
import { PopupMenuProps, PopupOptionData } from '@/lib/models/popupMenu';
import { useRef } from 'react';

export const PopupMenu = (props: PopupMenuProps) => {
  const {
    options,
    onSelectValue,
    children,
    hasCustomPosition = false,
    position,
    width = 'w-[125px]',
    handleMenuVisibility,
    showSelected = true,
  } = props || {};
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedValue, setSelectedValue] = useState<string>('');
  const open = Boolean(anchorEl);
  const [anchorPosition, setAnchorPosition] = useState<any>(null);
  const buttonRef = useRef<any>(null);

  useEffect(() => {
    if (options.length) {
      setSelectedValue(options[0].value);
    }
  }, [options.length]);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    if (hasCustomPosition) {
      const rect = buttonRef.current?.getBoundingClientRect();
      setAnchorPosition({
        top: rect.bottom + (position?.top ?? 0),
        left: rect.left + (position?.left ?? 0),
      });
    }
    handleMenuVisibility?.(true);
  };

  const handleClose = (option?: PopupOptionData) => {
    if (option) {
      setSelectedValue(option.value ?? '');
      onSelectValue?.(option);
    }
    setAnchorEl(null);
    setAnchorPosition(null);
    handleMenuVisibility?.(false);
  };

  return (
    <div>
      {children ? (
        <div
          onClick={handleClick}
          ref={buttonRef}
          className='cursor-pointer'
        >
          {children}
        </div>
      ) : (
        <div className='flex items-center'>
          <span className='text-textPrimary-100/70 font-semibold text-xs font-exo2'>
            {selectedValue}
          </span>
          <Button
            variant='text'
            className='h-6 w-6'
            label={
              <Image
                className={`h-6 w-6 opacity-50 transform ${open ? 'mt-2' : 'rotate-180'}`}
                src={homeIcSingleArrow}
                alt='homeIcSingleArrow'
              />
            }
            onClick={handleClick}
          />
        </div>
      )}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleClose()}
        anchorReference={hasCustomPosition ? 'anchorPosition' : undefined}
        anchorPosition={hasCustomPosition && anchorPosition}
        PaperProps={{
          className: `shadow-2xl ${width} rounded-lg h-auto px-2 mt-2`,
        }}
      >
        {options.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === selectedValue && showSelected}
            onClick={() => handleClose(option)}
            className={`font-exo2 font-normal text-sm text-textPrimary-100 px-2 py-1 rounded mt-1 ${
              option.value === selectedValue && showSelected
                ? 'bg-blue-500 text-white hover:bg-blue-500'
                : 'hover:bg-backgroundColor'
            }`}
          >
            <div className='flex items-center'>
              {!!option.icon && (
                <div className='flex items-center justify-center p-1.5 h-8 w-8 rounded-full bg-secondary-300 mr-1'>
                  <Image
                    src={option.icon}
                    alt='icon'
                  />
                </div>
              )}
              <span className={`${option.textColor}`}>{option.label}</span>
            </div>
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};
