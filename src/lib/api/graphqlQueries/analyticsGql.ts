import { gql } from '@apollo/client';

export const getPhysicianStatsQuery = gql`
  query GetPhysicianStats(
    $offset: Int
    $limit: Int
    $filters: PhysicianStatsFilters
  ) {
    getPhysicianStats(offset: $offset, limit: $limit, filters: $filters) {
      total_count
      data {
        provider_id
        physician_name
        profile_image
        practice
        recovery_score
        pain_score
        medication_score
        sleep_score
        diet_score
        activity_score
      }
    }
  }
`;

export const getPhysicianAnalyticsQuery = gql`
  query GetPhysicianAnalytics($filters: PhysicianAnalyticsFilters) {
    getPhysicianAnalytics(filters: $filters)
  }
`;
