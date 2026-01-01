import { gql } from '@apollo/client';

export const getPhysiciansQuery = gql`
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
        provider_id
        first_name
        last_name
        profile_image
      }
      total_count
      offset
      limit
    }
  }
`;

export const getPatientsQuery = gql`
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
        patient_id
        patient_name
        profile_image
      }
      total_count
      offset
      limit
    }
  }
`;

export const addPatientMutation = gql`
  mutation RegisterPatient($patient_attributes: PatientDataInput!) {
    registerPatient(patient_attributes: $patient_attributes) {
      patient_id
    }
  }
`;

export const addProviderMutation = gql`
  mutation AddProvider(
    $input: ProviderDataInput!
    $provider_type: ProviderRoleTypes
  ) {
    addProvider(input: $input, provider_type: $provider_type) {
      provider_id
    }
  }
`;
