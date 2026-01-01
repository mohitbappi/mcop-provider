import { gql } from '@apollo/client';

export const getPainSummaryQuery = gql`
  query ($treatment_key: Int!, $record_date: AWSDate!) {
    getPainSummary(treatment_key: $treatment_key, record_date: $record_date) {
      time
      count
      details
      recordings
    }
  }
`;

export const getPatientAnalyticsQuery = gql`
  query ($treatment_key: Int!, $record_type: String!) {
    getPatientAnalytics(
      treatment_key: $treatment_key
      record_type: $record_type
    ) {
      patient_data {
        time_period
        pain_score
        activity_score
        medication_score
        diet_score
        sleep_score
        recovery_score
      }
      clinic_data {
        time_period
        pain_score
        activity_score
        medication_score
        diet_score
        sleep_score
        recovery_score
      }
      lastUpdated: last_updated
    }
  }
`;

export const getFollowUpReadingsQuery = gql`
  query ($treatment_key: Int!, $record_date: AWSDate!) {
    getFollowUpReadings(
      treatment_key: $treatment_key
      record_date: $record_date
    ) {
      morning {
        pain
        sleep
        record_time
      }
      evening {
        pain
        diet
        medication
        activity
        record_time
      }
    }
  }
`;

export const refreshPatientAnalyticsQuery = gql`
  query ($treatment_key: Int) {
    refreshPatientAnalytics(
      treatment_key: $treatment_key
    ) {
      success
    }
  }
`;
