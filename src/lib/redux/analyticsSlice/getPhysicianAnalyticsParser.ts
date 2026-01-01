import {
  ParsedPhysicianAnalytics,
  PhysicianAnalyticsResponse,
} from '@/lib/models/physicianAnalyticsModel';

export const getPhysicianAnalyticsParser = (
  data: PhysicianAnalyticsResponse,
): ParsedPhysicianAnalytics => {
  const obj: ParsedPhysicianAnalytics = {};

  Object.keys(data).map((e) => {
    const {
      physician_name,
      time_period,
      activity_score = [],
      diet_score = [],
      medication_score = [],
      pain_score = [],
      recovery_score = [],
      sleep_score = [],
    } = data[e] || {};

    obj[e] = {
      physicianName: physician_name,
      painScore: pain_score,
      recoveryScore: recovery_score,
      medicationScore: medication_score,
      sleepScore: sleep_score,
      dietScore: diet_score,
      activityScore: activity_score,
      timePeriod: time_period,
    };
  });

  return obj;
};
