export interface RadioButtonProps {
  defaultValue: string;
  onChange?: (val: string) => void;
  radioOptions: RadioOption[];
}

export interface RadioOption {
  label: string;
  value: string;
}
