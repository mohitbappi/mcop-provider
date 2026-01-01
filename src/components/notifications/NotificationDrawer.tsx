import React, { useEffect, useState } from 'react';
import { Drawer, List } from '@mui/material';
import notificationsIcon from '../../../public/assets/images/home_ic_notification.svg';
import {
  deleteNotifications,
  fetchNotifications,
  unreadNotifications,
} from '@/components/notifications/service';
import { Notification } from '@/lib/models/notifications';
import Image from 'next/image';
import { Loading } from '@/components/notifications/loading';
import NotificationEmpty from '@/components/notifications/NotificationEmpty';
import { NotificationDrawerHeader } from '@/components/notifications/NotificationDrawerHeader';
import NotificationDrawerItem from '@/components/notifications/NotificationDrawerItems';

const NotificationDrawer: React.FC = () => {
  const [isLoading, setLoading] = useState(false);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    setLoading(true);
    fetchNotifications().then((response) => {
      setLoading(false);
      setNotifications(response?.notifications || []);
    });
  }, []);

  const handleDelete = async (id: number) => {
    await deleteNotifications([id]);
    setNotifications(
      notifications?.filter((notification: any) => notification.id !== id),
    );
  };

  const handleMarkAsRead = async (ids: number[]) => {
    await unreadNotifications(ids);
    setNotifications(
      notifications?.map((notification: any) => ({
        ...notification,
        isRead:
          ids.length > 0
            ? ids.includes(notification.id)
              ? true
              : notification.isRead
            : true,
      })),
    );
  };

  const handleFilterChange = (event: any) => {
    setFilter(event.target.value as string);
  };

  const filteredNotifications = notifications?.filter(
    (notification: any) =>
      filter === 'ALL' ||
      (filter === 'UNREAD' && !notification.isRead) ||
      (filter === 'READ' && notification.isRead) ||
      (filter == 'CRITICAL' &&
        notification.notifType.includes('ER_NOTIFICATION')) ||
      (filter == 'CHAT_REQUESTS' &&
        [
          'INITIATE_PATIENT_CHAT_REQUEST',
          'ASSIGN_PATIENT_CHAT_REQUEST',
          'REJECT_PATIENT_CHAT_REQUEST',
        ].includes(notification.notifType)),
  );

  return (
    <div className='relative'>
      <div className='bg-white bg-opacity-50'>
        <Image
          onClick={() => setDrawerOpen(true)}
          className={`cursor-pointer m-1 xs:mt-[10px] xs:mr-5 ${isDrawerOpen ? 'shadow-2xl rounded-md bg-[#ECECEC]' : ''}`}
          src={notificationsIcon}
          alt='filter'
        />
      </div>
      <Drawer
        anchor='right'
        open={isDrawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          className: 'w-[420px] mt-16',
        }}
        BackdropProps={{
          sx: {
            backgroundColor: 'rgba(0, 0, 0, 0.7)', // Adjust the opacity here
          },
        }}
      >
        <div className='max-h-full'>
          <div className='sticky top-0 z-10 bg-white'>
            <NotificationDrawerHeader
              filter={filter}
              handleFilterChange={handleFilterChange}
              handleMarkAsRead={handleMarkAsRead}
            />
          </div>
          {!(isLoading || filteredNotifications?.length > 0) ? (
            <NotificationEmpty />
          ) : (
            <List className='pb-10'>
              {isLoading ? (
                <Loading />
              ) : (
                filteredNotifications?.map((notification: any) => (
                  <NotificationDrawerItem
                    key={notification.id}
                    notification={notification}
                    handleMarkAsRead={handleMarkAsRead}
                    handleDelete={handleDelete}
                  />
                ))
              )}
            </List>
          )}
        </div>
      </Drawer>
    </div>
  );
};

export default NotificationDrawer;
