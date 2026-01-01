import { HTMLInputTypeAttribute } from 'react';

export interface SearchFieldProps {
  placeholder?: string;
  onChange: (val: string) => void;
  className?: string;
  type?: HTMLInputTypeAttribute;
  label?: string;
  totalCount?: number;
  currentCount?: number;
  hasMultiSearch?: boolean;
  onClearText?: () => void;
  onTapNext?: () => void;
  onTapPrevious?: () => void;
  value?: string;
}
