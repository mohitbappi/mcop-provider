import {
  UserTypePillProps,
  UserTypeCellProps,
} from '@/lib/models/userTypeCell';
import { UserType } from '@/utils/enums';

const UserTypePill = ({ text, className }: UserTypePillProps) => (
  <div
    className={`font-exo2 text-textPrimary-100 text-sm font-normal xs:text-[12px] xs:text-center
       flex items-center justify-center h-6 py-1 px-2 rounded ${className}`}
  >
    {text}
  </div>
);

const UserTypeCell = ({ isSubstitute }: UserTypeCellProps) => {
  if (isSubstitute === undefined || isSubstitute === null) {
    return <div className={'xs:text-center'}>-</div>;
  }
  if (isSubstitute)
    return (
      <UserTypePill
        className='w-10 bg-borderColor'
        text={UserType.Sub}
      />
    );
  return (
    <UserTypePill
      className='w-12 bg-blue-100/15'
      text={UserType.Team}
    />
  );
};

export { UserTypeCell };
