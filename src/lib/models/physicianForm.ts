import { FormFields, ProviderRoleTypes } from '@/utils/enums';

export interface PhysicianFormProps {
  onHandleField: (key: FormFields, value: string) => void;
  onGetPhysicians: (role: ProviderRoleTypes) => void;
  onGetMorePhysicians: (role: ProviderRoleTypes) => void;
  onSearchPhysicians: (val: string, role: ProviderRoleTypes) => void;
  onGetPatients: () => void;
  onGetMorePatients: () => void;
  onSearchPatients: (val: string) => void;
  updateIsSubstitute: (val: boolean) => void;
  updateIsAdmin: (val: boolean) => void;
}
