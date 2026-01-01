export interface CustomDropdownProps {
  options: Option[];
  onSelectOption: (val: Option[]) => void;
  width?: string;
  borderRadius?: string;
  paddingHorizontal?: string;
  height?: string;
  multiselect?: boolean;
  defaultValues?: Option[];
  placeholder?: string;
  hasIcon?: boolean;
  hasClose?: boolean;
  hasSearch?: boolean;
  searchPlaceholder?: string;
  valueFontSize?: string;
  label?: string;
  disabled?: boolean;
  disableOptions?: boolean;
  onSearch?: (str: string) => void;
  onLoadMoreData?: () => void;
  paginationLoading?: boolean;
  chipsBottomSpace?: string;
  placeholderColor?: string;
  showCount?: boolean;
  errorMsg?: string;
  isLoading?: boolean;
  arrowSize?: string;
  closeSize?: string;
  isRequired?: boolean;
}

export interface Option {
  label: string;
  id: string;
  icon?: string;
  hasWarning?: boolean;
}

export type ValuesType = Option[] | Option | null;
