import { SliderProps } from '@/lib/models/slider';
import { Slider as MuiSlider } from '@mui/material';

export const Slider = ({
  value,
  keyProp,
  onChange,
  options,
  showPlus = false
}: SliderProps) => {
  return (
    <MuiSlider
      value={value}
      key={keyProp}
      onChange={onChange}
      valueLabelDisplay='auto'
      min={options[0]}
      max={options[1]}
      className='text-blue-100 h-1 mt-[-8px]'
      slotProps={{
        thumb: {
          className: 'h-4 w-4 bg-white border border-solid border-2',
        },
        track: { className: 'border-none' },
        rail: { className: 'bg-borderColor' },
      }}
      valueLabelFormat={(val) => ((showPlus && val === options[1]) ? <span>{val}+</span> : val)}
    />
  );
};
