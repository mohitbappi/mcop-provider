export interface OnboardingStateModel {
  firstName: string;
  lastName: string;
  role: string;
  bio: string;
  email: string;
  password: string;
  userName: string;
  loading: boolean;
  passwordValidationsArr: PasswordValidations[];
  apiToken: string;
  inviteCode: string;
  code: string;
  profileImage: File | null;
  filledStep: number;
  currentStep: number;
  secretUrl: string;
  userNameError: string;
}

export interface PasswordValidations {
  validation: string;
  isValid: boolean;
}

export interface UserData {
  apiToken: string;
  firstName: string;
  lastName: string;
  role: string;
  inviteCode?: string;
  code?: string;
  secretUrl: string;
  bio: string;
  email: string;
}
