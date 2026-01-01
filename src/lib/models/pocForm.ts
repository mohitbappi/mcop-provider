import { FormFields, ProviderRoleTypes } from '@/utils/enums';

export interface PocFormProps {
  onHandleField: (key: FormFields, value: string) => void;
  onGetPhysicians: (role: ProviderRoleTypes) => void;
  onGetMorePhysicians: (role: ProviderRoleTypes) => void;
  onSearchPhysicians: (val: string, role: ProviderRoleTypes) => void;
  onGetPatients: () => void;
  onGetMorePatients: () => void;
  onSearchPatients: (val: string) => void;
}
