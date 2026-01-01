import { AnalyticsFilter, ValueType } from './analyticsStateModel';

export interface ReportingStatsProps {
  handleChange: (key: string, value: ValueType) => void;
  filter: AnalyticsFilter;
  disableOptions: boolean;
}
