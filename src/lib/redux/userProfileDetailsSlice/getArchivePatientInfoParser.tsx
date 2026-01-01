import {
  ArchivePatientInfoModel,
  ArchivePatientInfoResponseModel,
} from '@/lib/models/archivePatientInfoModel';

export const getArchivePatientInfoParser = (
  data: object,
): ArchivePatientInfoModel => {
  const {
    birth_date,
    gender,
    patient_id,
    patient_name,
    physician_name,
    poc_name,
    surgery_type,
    treatment_start_date,
    profile_image,
  } = data as ArchivePatientInfoResponseModel;

  return {
    birthDate: birth_date,
    gender,
    patientId: patient_id,
    patientName: patient_name,
    physicianName: physician_name,
    pocName: poc_name,
    surgeryType: surgery_type,
    treatmentStartDate: treatment_start_date,
    profileImage: profile_image,
  };
};
