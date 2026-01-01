import dayjs, { Dayjs } from 'dayjs';

export interface DatePickerProps {
  label: string;
  maxDate?: Dayjs;
  minDate?: Dayjs;
  errorMsg?: string;
  format?: string;
  onChangeDate: (date: string) => void;
  disabled?: boolean;
  width?: string;
  defaultValue?: Dayjs | null;
  height?: string;
  rounded?: string;
  isRequired?: boolean;
}
