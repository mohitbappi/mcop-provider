import { gql } from '@apollo/client';

export const getPatientInfoQuery = gql`
  query ($patient_id: String!) {
    getPatientInfo(patient_id: $patient_id) {
      id
      patient_id
      phone_number
      patient_name
      email
      birth_date
      gender
      profile_image
      treatment_key
      surgery_type
      treatment_start_date
      is_archived
      qr_key
      poc_name
      poc_id
      physician_name
      physician_id
      trajectory_score
      last_trajectory_score
      physician_id
      poc_id
      surgery_location
      emergency_contact_name
      emergency_contact_phone
      physician_profile_image
      poc_profile_image
      is_active
      pod
      treatment_status
    }
  }
`;

export const getArchivePatientInfoQuery = gql`
  query ($patient_id: String!) {
    getPatientInfo(patient_id: $patient_id) {
      patient_id
      patient_name
      birth_date
      gender
      profile_image
      surgery_type
      treatment_start_date
      poc_name
      physician_name
      pod
      treatment_status
    }
  }
`;

export const getReadingsQuery = gql`
  query ($treatment_key: Int!) {
    getReadings(treatment_key: $treatment_key) {
      activity {
        main_score
        last_day
        last_three_days
        last_week
      }
      diet {
        main_score
        last_day
        last_three_days
        last_week
      }
      medication {
        main_score
        last_day
        last_three_days
        last_week
      }
      pain {
        main_score
        last_day
        last_three_days
        last_week
      }
      sleep {
        main_score
        last_day
        last_three_days
        last_week
      }
    }
  }
`;

export const generateQrMutation = gql`
  mutation GenerateQr($patient_id: String!) {
    generateQr(patient_id: $patient_id) {
      qr_key
    }
  }
`;

export const getProviderInfoQuery = gql`
  query ($provider_id: String!) {
    getProvider(provider_id: $provider_id) {
      provider_id
      first_name
      last_name
      gender
      dob
      email
      practice
      phone_number
      patient_assigned
      profile_image
      provider_assigned
      is_substitute
      schedule {
        start_time
        end_time
        days_of_week
      }
    }
  }
`;

export const updatePatientStatusMutation = gql`
  mutation UpdatePatientStatus($patient_key: String!, $status: PatientStatus!) {
    updatePatientStatus(patient_key: $patient_key, status: $status) {
      info
    }
  }
`;

export const getAllReadingsQuery = gql`
  query ($treatment_key: Int!) {
    getAllReadings(treatment_key: $treatment_key) {
      pain
      activity
      diet
      sleep
      medication
      record_date
    }
  }
`;
