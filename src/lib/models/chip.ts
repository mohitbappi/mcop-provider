export interface ChipProps {
  label: string;
  id: string;
  icon?: string;
  onRemove: () => void;
  hasWarning?: boolean;
}
