import { FormFields, ProviderRoleTypes } from '@/utils/enums';

export interface PatientFormProps {
  onHandleField: (key: FormFields, value: string) => void;
  onGetPhysicians: (role: ProviderRoleTypes) => void;
  onGetMorePhysicians: (role: ProviderRoleTypes) => void;
  onSearchPhysicians: (val: string, role: ProviderRoleTypes) => void;
}
