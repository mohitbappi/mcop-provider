import { ProfileImageContainer } from '@/components/profileImageContainer';
import { PatientDetailCardProps } from '@/lib/models/patientDetailCard';
import { getDateFormattedFromString, getFirstName } from '@/utils/helpers';
import { useTranslations } from 'next-intl';

export const PatientDetailCard = (props: PatientDetailCardProps) => {
  const {
    imageUrl,
    patientName,
    onTapPatient,
    isArchived,
    lastMessage,
    msgTime,
    isSelected = false,
    className = '',
    bgColor = 'bg-white',
    unreadCount = 0,
  } = props || {};
  const t = useTranslations();

  return (
    <div
      className={`p-4 flex items-center justify-between cursor-pointer hover:bg-secondary-300 hover:rounded-2xl ${isSelected ? 'bg-secondary-300 rounded-2xl' : bgColor} ${className}`}
      onClick={onTapPatient}
    >
      <div className='flex items-center'>
        <ProfileImageContainer
          imageUrl={imageUrl}
          name={getFirstName(patientName)}
          height={40}
          width={40}
          rounded='rounded-full'
          textSize='text-base'
          imageType='PATIENT'
        />
        <div className='flex flex-col ml-4 w-[130px]'>
          <span className='font-exo2 font-bold text-base text-textPrimary-100 line-clamp-1 overflow-ellipsis'>
            {patientName}
          </span>
          <span className='font-exo2 font-medium text-xs text-textPrimary-100/70 overflow-clip line-clamp-1'>
            {lastMessage ?? 'NA'}
          </span>
        </div>
      </div>
      {isArchived ? (
        <div className='bg-textSecondary-100/10 py-1 px-2 rounded-[4px]'>
          <span className='font-exo2 text-sm font-normal text-textSecondary-100'>
            {t('archived')}
          </span>
        </div>
      ) : (
        <div className='flex flex-col'>
          <span
            className={`font-exo2 font-normal text-sm text-secondary-200 hover:text-textPrimary-100 ${isSelected && 'text-textPrimary-100'}`}
          >
            {getDateFormattedFromString(msgTime, 'hh:mm A')}
          </span>
          {unreadCount > 0 && (
            <div className='h-5 w-5 rounded-full bg-red-600 flex items-center justify-center mt-3 self-end'>
              <span className='font-medium text-white text-[11px]'>
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
