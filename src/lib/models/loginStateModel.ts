export interface LoginStateModel {
  email: FieldType;
  password: FieldType;
  isLoggedIn: boolean;
  loading: boolean;
}

export interface FieldType {
  value: string;
  error: string;
}
