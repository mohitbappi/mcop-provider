import React from 'react';
import noNotification from '../../../public/assets/images/noNotification.svg';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

const NotificationEmpty = () => {
  const t = useTranslations();
  return (
    <div className='flex flex-col items-center justify-center h-full min-h-[50vh] p-4 overflow-hidden'>
      <Image
        src={noNotification}
        alt='No notifications'
        className='w-1/2 h-auto mb-4'
      />
      <span className='font-bold text-lg'>No new notifications</span>
      <span className='whitespace-pre-wrap text-gray-500 text-center mt-2'>
        {t('noNotificationMessage')}
      </span>
    </div>
  );
};

export default NotificationEmpty;
