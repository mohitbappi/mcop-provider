import { gql } from '@apollo/client';

export const getSurgerySchedulesListing = gql`
  query ($offset: Int, $limit: Int, $filters: SurgerySchedulesFilters) {
    getSurgerySchedules(filters: $filters, offset: $offset, limit: $limit) {
      totalCount: total_count
      data {
        treatmentKey: treatment_key
        patientName: patient_name
        profileImage: profile_image
        surgeryType: surgery_type
        assignedTo: physician_name
        surgeryDate: surgery_date
        status: treatment_status
      }
    }
  }
`;

export const updateTreatmentMutation = gql`
  mutation UpdateTreatment(
    $treatment_key: Int!
    $input: TreatmentDataInput!
  ) {
    updateTreatment(
      treatment_key: $treatment_key
      input: $input
    ) {
      id
    }
  }
`;