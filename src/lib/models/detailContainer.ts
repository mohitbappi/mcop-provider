import { PopupOptionData } from './popupMenu';

export interface DetailContainerProps {
  children: React.ReactNode;
  label?: string;
  className?: string;
  hasPopupMenu?: boolean;
  options?: PopupOptionData[];
  defaultExpanded?: boolean;
  hasAccordion?: boolean;
  onSelectValue?: (val: PopupOptionData) => void;
}
