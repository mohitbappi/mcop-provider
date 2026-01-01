import React from 'react';
import NotificationFilter from '@/components/notifications/NotificationFilters';
import { useTranslations } from 'next-intl';

export function NotificationDrawerHeader(props: {
  filter: string;
  handleFilterChange: (event: any) => void;
  handleMarkAsRead: (ids: number[]) => Promise<void>;
}) {
  const t = useTranslations();
  const { filter, handleFilterChange, handleMarkAsRead } = props;
  return (
    <div className='p-4 flex items-center border-b'>
      <span className='font-bold text-sm'>{t('notifications')}</span>
      <NotificationFilter
        filter={filter}
        handleFilterChange={handleFilterChange}
      />
      <span className='flex-grow' />
      <span
        onClick={() => handleMarkAsRead([])}
        className='text-blue-500 text-xs cursor-pointer'
      >
        {t('markAllReadCta')}
      </span>
    </div>
  );
}
