import {
  ParsedPatientsData,
  ParsedPatientsResponse,
  PatientsResponse,
} from '@/lib/models/patientsModel';
import {
  ParsedProvidersData,
  ParsedProvidersResponse,
  ProvidersResponse,
} from '@/lib/models/providersModel';

export const getProvidersParser = (data: object): ParsedProvidersResponse => {
  const {
    data: resData,
    limit,
    offset,
    total_count,
  } = data as ProvidersResponse;

  const parsedData = resData?.map(
    (ele) =>
      ({
        firstName: ele.first_name,
        lastName: ele.last_name,
        providerId: ele.provider_id,
        profileImage: ele.profile_image ?? '',
        dob: ele.dob,
        email: ele.email,
        practice: ele.practice,
        phoneNumber: ele.phone_number,
        patientAssigned: ele.patient_assigned,
        providerAssigned: ele.provider_assigned,
        gender: ele.gender,
        role: ele.role,
        addedBy: ele.added_by,
        isSubstitute: ele.is_substitute,
        createdAt: ele.created_at,
      }) as ParsedProvidersData,
  );

  return {
    data: parsedData,
    limit,
    offset,
    totalCount: total_count,
  };
};

export const getPatientsParser = (data: object): ParsedPatientsResponse => {
  const {
    data: resData,
    limit,
    offset,
    total_count,
  } = data as PatientsResponse;

  const parsedData = resData?.map(
    (ele) =>
      ({
        patientId: ele.patient_id,
        phoneNumber: ele.phone_number,
        patientName: ele.patient_name,
        email: ele.email,
        birthDate: ele.birth_date,
        gender: ele.gender,
        profileImage: ele.profile_image,
        isActive: ele.is_active,
        qrKey: ele.qr_key,
        painAvg: ele.pain_avg,
        treatmentKey: ele.treatment_key,
        treatmentStartDate: ele.treatment_start_date,
        surgeryType: ele.surgery_type,
        physicianName: ele.physician_name,
        trajectoryScore: ele.trajectory_score,
        lastTrajectoryScore: ele.last_trajectory_score,
        surgeryLocation: ele.surgery_location,
        pod: ele.pod,
        treatmentStatus: ele.treatment_status
      }) as ParsedPatientsData,
  );

  return {
    data: parsedData,
    limit,
    offset,
    totalCount: total_count,
  };
};
