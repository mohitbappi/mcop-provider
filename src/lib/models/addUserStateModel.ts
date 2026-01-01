import { Option } from './dropdown';
import { FormFieldModel } from './formFieldModel';

export interface AddUserStateModel {
  firstName: FormFieldModel;
  lastName: FormFieldModel;
  gender: FormFieldModel;
  dob: FormFieldModel;
  email: FormFieldModel;
  contactNumber: FormFieldModel;
  emergencyContactName: FormFieldModel;
  emergencyContactNumber: FormFieldModel;
  surgeryType: FormFieldModel;
  surgeryLocation: FormFieldModel;
  surgeon: FormFieldModel;
  surgeryDate: FormFieldModel;
  userState: UserState;
  pocAssignedUnder: FormFieldModel;
  assignPatients: FormFieldModel;
  practice: FormFieldModel;
  assignSubordinates: FormFieldModel;
  shiftDays: FormFieldModel;
  shiftStartTime: FormFieldModel;
  shiftEndTime: FormFieldModel;
  substitutingFor: FormFieldModel;
}

interface UserState {
  isLoading: boolean;
  offset: number;
  limit: number;
  totalCount: number;
  physicians: Option[];
  paginationLoading: boolean;
  isUserCreated: boolean;
  isAddUserLoading: boolean;
  searchVal?: string;
  patientsOffset: number;
  patientsTotalCount: number;
  patientsLimit: number;
  patientsList: Option[];
  patientsPaginationLoading: boolean;
  patientsSearchVal?: string;
  isSubstitute: boolean;
  isAdmin: boolean;
}
