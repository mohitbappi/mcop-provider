import { ReactNode } from 'react';

export interface CommonHeaderProps {
  title: string;
  hasBack?: boolean;
  onBackClick?: () => void;
  paddingHorizontal?: string;
  rightComponent?: ReactNode;
  height?: string;
  titleFont?: string;
  postTitleComponent?: ReactNode;
}
