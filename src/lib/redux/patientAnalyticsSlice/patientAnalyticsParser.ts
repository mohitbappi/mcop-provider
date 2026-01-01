import {
  FollowUpReadings,
  ParsedFollowUpReadings,
  ParsedPatientGraphData,
  PatientGraphData,
} from '@/lib/models/patientAnalyticsStateModel';
import {
  ChatHistoryResponse,
  ParsedChatHistoryResponse,
} from '@/lib/models/aiChatHistoryResponse';
import { getNewPainScore } from '@/utils/helpers';
import dayjs from 'dayjs';

export const getPatientAnalyticsParser = (
  data: PatientGraphData,
): ParsedPatientGraphData => {
  const { clinic_data, patient_data, lastUpdated } = data || {};

  const clinicData = clinic_data.map((ele) => ({
    timePeriod: ele.time_period,
    recoveryScore: ele.recovery_score,
    painScore: ele.pain_score,
    activityScore: ele.activity_score,
    medicationScore: ele.medication_score,
    dietScore: ele.diet_score,
    sleepScore: ele.sleep_score,
  }));

  const patientData = patient_data.map((ele) => ({
    timePeriod: ele.time_period,
    recoveryScore: ele.recovery_score,
    painScore: ele.pain_score,
    activityScore: ele.activity_score,
    medicationScore: ele.medication_score,
    dietScore: ele.diet_score,
    sleepScore: ele.sleep_score,
  }));

  const currentTime = dayjs().unix();

  return {
    clinicData,
    patientData,
    lastUpdated: Math.floor((currentTime - lastUpdated) / (60))
  };
};


export const getPromptReadingsParser = (
  data: FollowUpReadings,
): ParsedFollowUpReadings => {
  const { evening, morning } = data || {};

  const eve = {
    pain: getNewPainScore(evening.pain),
    recordTime: evening.record_time,
    medication: evening.medication,
    diet: evening.diet,
    activity: evening.activity,
  };

  const mor = {
    pain: getNewPainScore(morning.pain),
    recordTime: morning.record_time,
    sleep: morning.sleep,
  };

  return { evening: eve, morning: mor };
};
