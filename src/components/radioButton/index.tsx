import { useEffect, useState } from 'react';
import { FormControlLabel, Radio, RadioGroup } from '@mui/material';
import { RadioButtonProps } from '@/lib/models/radioButton';
import { activeRadio, inactiveRadio } from '../../../public/assets/images';
import Image from 'next/image';

export const RadioButton = (props: RadioButtonProps) => {
  const { defaultValue, radioOptions, onChange } = props || {};
  const [selectedValue, setSelectedValue] = useState(defaultValue);

  useEffect(() => {
    setSelectedValue(defaultValue);
  }, [defaultValue]);

  const onSelectOption = (_e: any, val: string) => {
    onChange?.(val);
    setSelectedValue(val);
  };

  return (
    <RadioGroup
      value={selectedValue}
      defaultValue={defaultValue}
      onChange={onSelectOption}
      sx={{ flex: 1, flexDirection: 'row' }}
    >
      {radioOptions.map((radio) => (
        <FormControlLabel
          key={radio.value}
          value={radio.value}
          label={radio.label}
          slotProps={{
            typography: {
              className:
                'font-exo2 font-medium text-base text-textSecondary-100',
            },
          }}
          control={
            <Radio
              icon={
                <Image
                  src={inactiveRadio}
                  alt='inactiveRadio'
                />
              }
              checkedIcon={
                <Image
                  src={activeRadio}
                  alt='activeRadio'
                />
              }
            />
          }
        />
      ))}
    </RadioGroup>
  );
};
