import { Dayjs } from 'dayjs';

export interface CustomDateRangePickerProps {
  onSetDate: (startDate: Date | null, endDate: Date | null) => void;
  placeholder: string;
  isClear?: boolean;
  width?: string;
  setFocus?: (val: boolean) => void;
  defaultValue?: { startDate: Date; endDate: Date } | null;
}

export interface RangeData {
  startDate: Date;
  endDate: Date;
  key: string;
}
