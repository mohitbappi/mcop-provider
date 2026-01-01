import { ParsedData } from './patientsForCommunicationResponseModel';

export interface PatientListingProps {
  patients: ParsedData[];
  onTapPatient: (patient: ParsedData) => void;
  onLoadMoreData?: () => void;
  paginationLoading?: boolean;
  selectedPatientId?: number;
}
