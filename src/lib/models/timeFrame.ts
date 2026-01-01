import { AnalyticsFilter } from './analyticsStateModel';

export interface TimeFrameProps {
  onSetDate: (startDate: Date | null, endDate: Date | null) => void;
  filter: AnalyticsFilter;
}
