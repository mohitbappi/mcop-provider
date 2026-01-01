import { FormFields } from '@/utils/enums';
import { FormFieldModel } from './formFieldModel';
import { Dayjs } from 'dayjs';

export interface FieldProps {
  field: FormFieldModel;
  width?: string;
  disabled?: boolean;
  onHandleChange: (key: FormFields, value: string) => void;
  maxLength?: number;
  minLength?: number;
  isRequired?: boolean;
}
