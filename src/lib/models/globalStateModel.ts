import { ProviderRoleTypes, ToastType } from '@/utils/enums';

export interface GlobalStateModel {
  toast: {
    show: boolean;
    message: string;
    toastType: ToastType;
    callBack?: () => void;
  };
  rolesConfig: RolesConfig | null;
  userData: LoggedInUserData | null;
  loader: boolean;
  surgerySchedulesSnoozeTime: number | null;
}

export interface LoggedInUserData {
  userId: number | string;
  fullName: string;
  userName: string;
  profile: string;
  email: string;
  pId: string;
  groups: string[];
  role: ProviderRoleTypes;
  isAccessTimeout: boolean;
  daysOfWeek?: number[],
  startTime?: number,
  endTime?: number
}

export interface RolesConfig {
  [key: string]: { [roleKey: string]: string };
}
