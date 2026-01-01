import { FormFields, ProviderRoleTypes } from '@/utils/enums';
import { ReactNode } from 'react';
import { ButtonProps } from './button';

export interface EditPatientFormProps {
  userId: string;
  onHandleField: (key: FormFields, value: string, id?: string) => void;
  onGetPhysicians: (
    providerType?: ProviderRoleTypes.physician | ProviderRoleTypes.poc,
    loadMore?: boolean,
  ) => void;
  onSearchPhysicians: (
    val: string,
    providerType?: ProviderRoleTypes.physician | ProviderRoleTypes.poc,
  ) => void;
}

export interface ProfileImageConfigState {
  file: File | undefined;
  path: string;
}

export interface ConfirmationModalProps {
  title: string;
  children?: ReactNode;
  primaryButtonProps?: ButtonProps;
  secondaryButtonProps?: ButtonProps;
  leftContent?: ReactNode;
  primaryButtonLoading?: boolean;
  primaryButtonColor?: string;
}
