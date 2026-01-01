import { ReactNode } from 'react';

export interface FilterContainerProps {
  title: string;
  children: ReactNode;
  hasListTooltip?: boolean;
  inFocus?: boolean;
}
