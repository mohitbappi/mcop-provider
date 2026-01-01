import {
  AllReadingsModel,
  ParsedAllReadings,
  ReadingsModel,
  ReadingsModelResponse,
} from '@/lib/models/userProfileDetailsStateModel';

export const getReadingsParser = (data: object): ReadingsModel => {
  const { activity, diet, medication, pain, sleep } =
    data as ReadingsModelResponse;

  return {
    activity: {
      lastDay: activity?.last_day,
      lastThreeDays: activity?.last_three_days,
      lastWeek: activity?.last_week,
      mainScore: activity?.main_score,
    },
    diet: {
      lastDay: diet?.last_day,
      lastThreeDays: diet?.last_three_days,
      lastWeek: diet?.last_week,
      mainScore: diet?.main_score,
    },
    medication: {
      lastDay: medication?.last_day,
      lastThreeDays: medication?.last_three_days,
      lastWeek: medication?.last_week,
      mainScore: medication?.main_score,
    },
    pain: {
      lastDay: pain?.last_day,
      lastThreeDays: pain?.last_three_days,
      lastWeek: pain?.last_week,
      mainScore: pain?.main_score,
    },
    sleep: {
      lastDay: sleep?.last_day,
      lastThreeDays: sleep?.last_three_days,
      lastWeek: sleep?.last_week,
      mainScore: sleep?.main_score,
    },
  };
};

export const getAllReadingsParser = (data: AllReadingsModel[]): ParsedAllReadings[] => {
  
    const responseData = data.map((ele) => ({
      recordDate: ele.record_date,
      pain: ele.pain,
      activity: ele.activity,
      medication: ele.medication,
      diet: ele.diet,
      sleep: ele.sleep,
    }));

    return responseData
};

