import { Dayjs } from 'dayjs';

export interface TimePickerProps {
  label: string;
  errorMsg?: string;
  format?: string;
  onChangeTime: (date: string) => void;
  disabled?: boolean;
  width?: string;
  defaultValue?: Dayjs | null;
}
