import { DataTableSort } from './dataTable';

export interface SurgerySchedulesStateModel {
  isLoading: boolean;
  totalCount: number;
  searchVal: string;
  patients: SurgerySchedulesListing[];
  sortObj: DataTableSort;
  surgeryDate: Date | number;
  updateLoading: boolean;
  isStatusUpdated: boolean;
  surgerySchedulesCount: number,
  surgerySchedules: SurgerySchedulesListing[];
}

export interface SurgerySchedulesListing {
  treatmentKey: number;
  patientName: string;
  profileImage: string;
  surgeryType: string;
  assignedTo: string;
  surgeryDate: number;
  status: string;
}
