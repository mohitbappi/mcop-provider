export interface ArchivePatientInfoModel {
  patientId?: string;
  patientName?: string;
  birthDate?: string;
  gender?: string;
  treatmentStartDate?: number;
  surgeryType?: string;
  pocName?: string;
  physicianName?: string;
  profileImage: string;
}

export interface ArchivePatientInfoResponseModel {
  patient_id: string;
  patient_name: string;
  birth_date: string;
  gender: string;
  profile_image: string;
  treatment_start_date: number;
  surgery_type: string;
  poc_name: string;
  physician_name: string;
}
