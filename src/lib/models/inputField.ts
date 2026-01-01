import { HTMLInputTypeAttribute, ReactNode } from 'react';
import { FieldValues, Path, UseFormRegister } from 'react-hook-form';

export interface InputFieldProps<T extends FieldValues> {
  label: string;
  placeholder?: string;
  onChange: (val: string) => void;
  errorMsg?: string;
  value: string;
  type?: HTMLInputTypeAttribute;
  isPhoneField?: boolean;
  multiline?: boolean;
  maxLength?: number;
  minLength?: number;
  register?: UseFormRegister<T>;
  name?: Path<T>;
  helperText?: string;
  size?: 'small' | 'medium';
  success?: boolean;
  width?: string;
  disabled?: boolean;
  onSubmit?: Function;
  hasError?: boolean;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  borderRadius?: string;
  height?: string;
  fontSize?: string;
  isRequired?: boolean;
}
