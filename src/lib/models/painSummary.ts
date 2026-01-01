import { PainSummary } from './patientAnalyticsStateModel';

export interface PainSummaryProps {
  patientName: string;
  treatmentKey: number;
}

export interface DailyPainReadingsProps {
  painSummary: PainSummary;
}

export interface PainReadingRowProps {
  time: string,
  reportings: number,
  countData: CountData | {},
  painDetails: PainDetails | {},
}

export interface Schedule {
  [key: string]: string[];
  am: string[];
  pm: string[];
}

export interface CountData {
  1?: number;
  2?: number;
  3?: number;
}

export interface PainDetails {
  [key: string]: number;
}
