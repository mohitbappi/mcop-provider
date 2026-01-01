import { ToggleSwitchProps } from '@/lib/models/toggleSwitch';
import React, { useEffect, useState } from 'react';

const ToggleSwitch = (props: ToggleSwitchProps) => {
  const {
    label,
    defaultChecked = false,
    disabled = false,
    onClick,
    isReverse = false,
    isSpaceBetween = false,
    checked,
    labelColor = 'text-textPrimary-100/50',
    height = 'h-4',
    width = 'w-8',
    circleClassName = 'h-3 w-3',
    leftMargin = 'left-[2px]',
    rightMargin = 'right-[14px]',
  } = props || {};
  const [isOn, setIsOn] = useState(
    checked !== undefined ? checked : defaultChecked,
  );

  useEffect(() => {
    if (checked !== undefined) {
      setIsOn(checked);
    } else {
      setIsOn(defaultChecked);
    }
  }, [checked, defaultChecked]);

  const toggleSwitch = () => {
    const newState = !isOn;
    if (checked === undefined) {
      setIsOn(newState);
    }
    onClick(newState);
  };

  return (
    <div
      className={`flex items-center ${isSpaceBetween ? 'justify-between' : 'justify-center'} ${disabled && 'opacity-40'} ${isReverse ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div
        className={`relative inline-block ${height} ${width} transition duration-200 ease-linear
          ${isOn ? 'bg-blue-100' : 'bg-textSecondary-100/30'} rounded-full ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} shadow-inner`}
        onClick={disabled ? () => {} : toggleSwitch}
      >
        <span
          className={`absolute ${isOn ? rightMargin : leftMargin} top-0 bottom-0 inline-block transform bg-white rounded-full shadow-md 
            transition-transform duration-200 ease-linear ${isOn ? 'translate-x-full' : ''} self-center ${circleClassName}`}
        ></span>
      </div>
      <span
        className={`font-exo2 text-base font-normal ${labelColor} ${isReverse ? 'mr-2' : 'ml-2'}`}
      >
        {label}
      </span>
    </div>
  );
};

export default ToggleSwitch;
