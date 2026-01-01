import { ProviderRoleTypes } from '@/utils/enums';

export interface UserProfileDetailsModalRefProps {
  openModal: (
    patientId: string,
    userRole: ProviderRoleTypes,
    isActive: boolean,
    isArchivedView: boolean
  ) => void;
}
