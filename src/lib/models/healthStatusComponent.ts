import { Trend } from '@/utils/enums';

export interface HealthStatusComponentProps {
  label: string;
  icon: string;
  percentValue: number | string;
  trend?: Trend;
  hasRightBorder?: boolean;
  hasBottomBorder?: boolean;
}
