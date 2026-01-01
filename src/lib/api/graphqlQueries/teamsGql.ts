import { gql } from '@apollo/client';

export const getPatientsQuery = gql`
  query (
    $offset: Int!
    $limit: Int!
    $active_status: ActiveStatus!
    $search: String
    $order_by: String
    $sort_type: SortType
    $surgery_type: [SurgeryType]
    $gender: [GenderType]
    $surgery_date: [Int]
    $dob: [AWSDate]
    $pod: [Int]
    $pain_status: [PainType]
    $condition: [ConditionType]
    $providers: [String]
  ) {
    getPatients(
      offset: $offset
      limit: $limit
      filters: {
        active_status: $active_status
        search: $search
        order_by: $order_by
        sort_type: $sort_type
        surgery_type: $surgery_type
        gender: $gender
        surgery_date: $surgery_date
        dob: $dob
        pain_status: $pain_status
        condition: $condition
        providers: $providers
        pod: $pod
      }
    ) {
      data {
        patient_id
        phone_number
        patient_name
        email
        birth_date
        gender
        profile_image
        is_active
        qr_key
        pain_avg
        treatment_key
        treatment_start_date
        surgery_type
        physician_name
        trajectory_score
        last_trajectory_score
        pod
        treatment_status
      }
      total_count
      offset
      limit
    }
  }
`;

export const getPatientsCountQuery = gql`
  query (
    $active_status: ActiveStatus!
    $surgery_type: [SurgeryType]
    $gender: [GenderType]
    $surgery_date: [Int]
    $dob: [AWSDate]
    $pod: [Int]
    $pain_status: [PainType]
    $condition: [ConditionType]
    $providers: [String]
  ) {
    getPatients(
      filters: {
        active_status: $active_status
        surgery_type: $surgery_type
        gender: $gender
        surgery_date: $surgery_date
        dob: $dob
        pain_status: $pain_status
        condition: $condition
        providers: $providers
        pod: $pod
      }
    ) {
      total_count
    }
  }
`;

export const getProvidersQuery = gql`
  query (
    $offset: Int!
    $limit: Int!
    $active_status: ActiveStatus!
    $provider_type: [ProviderRoleTypes]
    $order_by: String
    $sort_type: SortType
    $dob: [AWSDate]
    $gender: [GenderType]
    $speciality: [SpecialityType]
    $search: String
  ) {
    getProviders(
      filters: {
        offset: $offset
        limit: $limit
        active_status: $active_status
        provider_type: $provider_type
        order_by: $order_by
        sort_type: $sort_type
        dob: $dob
        gender: $gender
        speciality: $speciality
        search: $search
      }
    ) {
      data {
        id
        provider_id
        first_name
        last_name
        gender
        dob
        email
        phone_number
        practice
        patient_assigned
        provider_assigned
        profile_image
        role
        is_substitute
        created_at
      }
      total_count
      offset
      limit
    }
  }
`;

export const getProvidersCountQuery = gql`
  query (
    $active_status: ActiveStatus!
    $provider_type: [ProviderRoleTypes]
    $dob: [AWSDate]
    $gender: [GenderType]
    $speciality: [SpecialityType]
  ) {
    getProviders(
      filters: {
        active_status: $active_status
        provider_type: $provider_type
        dob: $dob
        gender: $gender
        speciality: $speciality
      }
    ) {
      total_count
    }
  }
`;

export const getS3SignedUrl = gql`
  query MyQuery($imageType: SignedUrlTypes!, $imageKey: String!) {
    getS3SignedUrl(imageKey: $imageKey, imageType: $imageType)
  }
`;

export const reInviteProvider = gql`
  mutation reInviteProvider($provider_id: String!) {
    reInviteProvider(provider_id: $provider_id) {
      provider_id
    }
  }
`;
