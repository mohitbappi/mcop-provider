import { gql } from '@apollo/client';

export const editPatientMutation = gql`
  mutation EditPatient(
    $patient_id: String!
    $patient_attributes: PatientDataInput!
    $is_archived: Boolean
  ) {
    editPatient(
      patient_id: $patient_id
      patient_attributes: $patient_attributes
      is_archived: $is_archived
    ) {
      patient_id
    }
  }
`;

export const deletePatientData = gql`
  mutation deletePatientData($patient_id: String!) {
    deletePatientData(patient_id: $patient_id)
  }
`;

export const getProviderDetailsQuery = gql`
  query ($provider_id: String!) {
    getProvider(provider_id: $provider_id) {
      providerId: provider_id
      firstName: first_name
      lastName: last_name
      gender
      dob
      email
      practice
      phoneNumber: phone_number
      patientAssigned: patient_assigned
      profileImage: profile_image
      providerAssigned: provider_assigned
      isSubstitute: is_substitute
      secondaryPhone: secondary_phone
      secondaryEmail: secondary_email
      bio
      schedule {
        startTime: start_time
        endTime: end_time
        daysOfWeek: days_of_week
      }
    }
  }
`;

export const getAllPhysiciansQuery = gql`
  query (
    $offset: Int!
    $limit: Int!
    $active_status: ActiveStatus!
    $provider_type: [ProviderRoleTypes]
    $search: String
    $order_by: String
  ) {
    getProviders(
      filters: {
        offset: $offset
        limit: $limit
        active_status: $active_status
        provider_type: $provider_type
        search: $search
        order_by: $order_by
      }
    ) {
      data {
        providerId: provider_id
        firstName: first_name
        lastName: last_name
        profileImage: profile_image
      }
      totalCount: total_count
      offset
      limit
    }
  }
`;

export const getAllPatientsQuery = gql`
  query (
    $offset: Int!
    $limit: Int!
    $active_status: ActiveStatus!
    $search: String
    $order_by: String
  ) {
    getPatients(
      offset: $offset
      limit: $limit
      filters: {
        active_status: $active_status
        search: $search
        order_by: $order_by
      }
    ) {
      data {
        patientId: patient_id
        patientName: patient_name
        profileImage: profile_image
        phoneNumber: phone_number
        surgeryType: surgery_type
      }
      totalCount: total_count
      offset
      limit
    }
  }
`;

export const editProviderMutation = gql`
  mutation EditProvider($input: EditProviderDataInput!) {
    editProvider(input: $input) {
      provider_id
    }
  }
`;
export const deleteProviderMutation = gql`
  mutation DeleteProvider($provider_id: String!) {
    deleteProvider(provider_id: $provider_id) {
      success
    }
  }
`;

export const getAssignedUsersQuery = gql`
  query GetAssignedUsers($provider_id: String!) {
    getAssignedUsers(provider_id: $provider_id) {
      patients {
        patientId: patient_id
        firstName: first_name
        middleName: middle_name
        lastName: last_name
        profileImage: profile_image
        phoneNumber: phone_number
        surgeryType: surgery_type
        trajectoryScore: trajectory_score
        lastTrajectoryScore: last_trajectory_score
        pod
        treatmentStatus: treatment_status
      }
      providers {
        providerId: provider_id
        firstName: first_name
        lastName: last_name
        profileImage: profile_image
        email
        phoneNumber: phone_number
        practice
      }
    }
  }
`;
