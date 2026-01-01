import { SyntheticEvent } from 'react';

export interface ITabsData {
  value: string;
  label: string;
  className?: string;
}

export interface TabsProps<T> {
  tabsData: ITabsData[];
  onValueChange?: (_: SyntheticEvent, newValue: T) => void;
  defaultValue?: string;
  disabled?: boolean;
  fixedWidth?: boolean;
  className?: string;
  variant?: 'fullWidth' | 'standard' | 'scrollable' | undefined;
  tabClassName?: number | string;
  xsWidth?: string;
  customWidth?: string;
  altWidth?:string;
}
