export interface DropdownProps {
  options: Option[];
  label?: string;
  placeholder?: string;
  errorMsg?: string;
  hasIcon?: boolean;
  multiple?: boolean;
  hasSearch?: boolean;
  onSelectOption: (value: ValuesType) => void;
  disabled?: boolean;
  onClickDropdown?: () => void;
  loading?: boolean;
  paginationLoading?: boolean;
  onLoadMoreData?: () => void;
  hasPagination?: boolean;
  onSearch?: (val: string) => void;
  hasGroup?: boolean;
  selectedValues?: ValuesType;
  borderRadius?: string;
  chipTopMargin?: string;
  width?: string;
  isSmallDropdown?: boolean;
  minHeight?: string;
  limitTags?: number;
  onHitEnter?: (val: string) => void;
  hasArrow?: boolean;
}

export interface Option {
  label: string;
  id: string;
  icon?: string;
  value?: string;
}

export type ValuesType = Option[] | Option | null;
