import { ParsedFollowUpReadings } from './patientAnalyticsStateModel';

export interface DailyPromptsProps {
  promptReadings: ParsedFollowUpReadings | null | undefined;
  promptTextSize?: string;
  timeTextSize?: string;
}
