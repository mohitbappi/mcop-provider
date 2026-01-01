import { ChangeEvent } from 'react';
import { CheckboxProps, Checkbox as MuiCheckbox } from '@mui/material';
import Image from 'next/image';
import {
  inactiveCheckBox,
  activeCheckBox,
} from '../../../public/assets/images';

export const Checkbox = ({
  keyProp,
  label,
  checked,
  defaultChecked,
  name,
  disabled = false,
  onChange,
  checkboxProps,
  disabledOpacity = 'opacity-40',
  labelTextColor = 'text-textPrimary-100'
}: {
  keyProp?: string | number;
  label?: string;
  disabled?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  name?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  checkboxProps?: CheckboxProps;
  disabledOpacity?: string;
  labelTextColor?: string;
}) => {
  return (
    <div
      className={`flex items-center space-x-2
      ${disabled ? 'cursor-not-allowed' : ''}`}
      key={keyProp}
    >
      <MuiCheckbox
        key={keyProp}
        checked={checked}
        name={name}
        className='w-5 h-5'
        disabled={disabled}
        defaultChecked={defaultChecked}
        onChange={onChange}
        icon={
          <Image
            className={disabled ? disabledOpacity : 'opacity-100'}
            src={inactiveCheckBox}
            alt='inactiveCheckBox'
          />
        }
        checkedIcon={
          <Image
            className={disabled ? disabledOpacity : 'opacity-100'}
            src={activeCheckBox}
            alt='activeCheckBox'
          />
        }
        edge={false}
        {...checkboxProps}
      />

      {label && (
        <span
          className={`font-exo2 text-base font-normal
        ${disabled ? 'text-textSecondary-100' : labelTextColor}`}
        >
          {label}
        </span>
      )}
    </div>
  );
};
