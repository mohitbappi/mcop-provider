import { UserType } from '@/utils/enums';

export interface UserTypePillProps {
  text: UserType;
  className?: string;
}

export interface UserTypeCellProps {
  isSubstitute: boolean;
}
