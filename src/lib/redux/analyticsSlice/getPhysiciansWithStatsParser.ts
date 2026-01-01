import {
  ParsedPhysicians,
  ParsedPhysiciansWithStats,
  PhysiciansWithStatsResponse,
} from '@/lib/models/physiciansWithStatsModel';

export const getPhysiciansWithStatsParser = (
  data: PhysiciansWithStatsResponse,
): ParsedPhysiciansWithStats => {
  const res: ParsedPhysicians[] = [];
  const { data: physiciansData, total_count } = data || {};

  physiciansData.map((ele) => {
    const {
      physician_name,
      provider_id,
      practice,
      profile_image,
      recovery_score = 0,
      sleep_score = 0,
      activity_score = 0,
      diet_score = 0,
      medication_score = 0,
      pain_score = 0,
    } = ele || {};

    res.push({
      activity: activity_score,
      diet: diet_score,
      fullName: physician_name,
      medication: medication_score,
      pain: pain_score,
      physicianId: provider_id,
      practice,
      profileImage: profile_image,
      recovery: recovery_score,
      sleep: sleep_score,
    });
  });

  return { totalCount: total_count, data: res };
};
