import { Option } from './dropdown';
import { FormFieldModel } from './formFieldModel';
import { PatientInfoModel } from './userProfileDetailsStateModel';

interface FormFieldModelWithId extends FormFieldModel {
  id: string;
}

export interface EditUserStateModel {
  patientDetails: PatientInfoModel | null;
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
  surgeon: FormFieldModelWithId;
  surgeryDate: FormFieldModel;
  editUserState: EditUserState;
  pocAssignedUnder: FormFieldModel;
  assignPatients: FormFieldModel;
  practice: FormFieldModel;
  assignSubordinates: FormFieldModel;
  shiftDays: FormFieldModel;
  shiftStartTime: FormFieldModel;
  shiftEndTime: FormFieldModel;
  substitutingFor: FormFieldModel;
  assignedPoc: FormFieldModelWithId;
}

interface EditUserState {
  isLoading: boolean;
  offset: number;
  limit: number;
  pocsTotalCount: number;
  physiciansTotalCount: number;
  physicians: Option[];
  pocs: Option[];
  paginationLoading: boolean;
  isUserCreated: boolean;
  isEditUserLoading: boolean;
  searchVal?: string;
  patientsOffset: number;
  patientsTotalCount: number;
  patientsLimit: number;
  patientsList: Option[];
  patientsPaginationLoading: boolean;
  isProviderLoading: boolean;
  patientsSearchVal?: string;
  isSubstitute: boolean;
  isAdmin: boolean;
  isFormSubmitting: boolean;
  isArchived: boolean;
  isActive: boolean;
  moveToArchive: boolean;
  patientProfileImageUrl: string;
  physicianProfileImageUrl: string;
  pocProfileImageUrl: string;
  localImageUrl: string;
  archivedSuccess: boolean;
}
