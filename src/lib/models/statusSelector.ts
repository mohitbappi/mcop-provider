import { ProfileState } from '@/utils/enums';

export interface OptionData {
  value: ProfileState;
  label: string;
  permissionKey?: string;
}
