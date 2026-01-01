'use client';

import { useState, MouseEvent } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Button } from '@/components/button';
import Image from 'next/image';
import { homeIcSingleArrow } from '../../../../public/assets/images';
import { SurgeryScheduleState, TreatmentStatus } from '@/utils/enums';

export interface OptionData {
  value: SurgeryScheduleState | TreatmentStatus;
  label: string;
}

export interface StatusSelectorProps {
  selectedStatus: SurgeryScheduleState | TreatmentStatus;
  setSelectedStatus: (val: SurgeryScheduleState | TreatmentStatus) => void;
  options: Array<OptionData>;
  title?: string;
  paddingHorizontal?: string;
}

export const StatusSelector = (props: StatusSelectorProps) => {
  const {
    options,
    selectedStatus,
    setSelectedStatus,
    title,
    paddingHorizontal = 'px-2',
  } = props || {};
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (option?: OptionData) => {
    if (option) {
      setSelectedStatus(option.value);
    }
    setAnchorEl(null);
  };

  return (
    <div>
      <Button
        variant='text'
        data-state={open ? 'active' : ''}
        className='h-6 data-[state=active]:bg-white px-0'
        label={
          <div className='flex items-center'>
            {!!title && (
              <span
                className={`${open ? 'text-blue-100' : 'text-textPrimary-100'} font-normal text-base mr-2`}
              >
                {title}
              </span>
            )}
            <Image
              className={`h-6 w-6 transform ${open ? 'mt-1.5' : 'rotate-180'}`}
              src={homeIcSingleArrow}
              alt='homeIcSingleArrow'
            />
          </div>
        }
        onClick={handleClick}
      />
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleClose()}
      >
        {options.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === selectedStatus}
            onClick={() => handleClose(option)}
            className={`font-exo2 font-normal text-sm text-textPrimary-100 ${paddingHorizontal} py-1 rounded mt-1 ${
              option.value === selectedStatus
                ? 'bg-blue-500 text-white hover:bg-blue-500'
                : 'hover:bg-backgroundColor'
            }`}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};
