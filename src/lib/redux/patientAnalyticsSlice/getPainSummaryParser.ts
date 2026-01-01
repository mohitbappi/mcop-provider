import { PainData, PainSummary } from '@/lib/models/patientAnalyticsStateModel';

export const getPainSummaryParser = (data: PainData[]): PainSummary => {
  return data.reduce((acc, curr) => {
    const { time, count, details, ...rest } = curr;
    acc[time] = {
      count: JSON.parse(count),
      details: JSON.parse(details),
      ...rest,
    };
    return acc;
  }, {} as PainSummary);
};
