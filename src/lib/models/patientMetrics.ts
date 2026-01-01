import { AnalyticsFilter, ValueType } from './analyticsStateModel';

export interface PatientMetricsProps {
  handleChange: (key: string, value: ValueType) => void;
  filter: AnalyticsFilter
}
