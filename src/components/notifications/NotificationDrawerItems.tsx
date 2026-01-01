import React, { useRef, useState } from 'react';
import { IconButton, ListItem, ListItemAvatar } from '@mui/material';
import Image from 'next/image';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import trashIcon from '../../../public/assets/images/trashIcons.svg';
import { ProfileImageContainer } from '@/components/profileImageContainer';

interface NotificationDrawerItemProps {
  notification: any;
  handleMarkAsRead: (ids: number[]) => void;
  handleDelete: (id: number) => void;
}

const formatDate = (epoch: number) => {
  dayjs.extend(relativeTime);
  let tms = dayjs(new Date(epoch * 1000));
  let s = tms.from(dayjs(new Date()));
  return `${s} at ${tms.format('hh:mm A')}`;
};

const NotificationDrawerItem: React.FC<NotificationDrawerItemProps> = ({
  notification,
  handleMarkAsRead,
  handleDelete,
}) => {
  const [showDeleteButton, setShowDeleteButton] = useState<boolean>(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleLongPress = () => {
    setShowDeleteButton(true);
  };

  const handleTouchStart = () => {
    timeoutRef.current = setTimeout(handleLongPress, 500);
  };

  const handleTouchEnd = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  let userInfo = JSON.parse(notification?.userInfo || '{}');
  let profileImage = userInfo?.profile_image ?? '';
  return (
    <ListItem
      onClick={() => handleMarkAsRead([notification.id])}
      key={notification.id}
      className={`flex flex-row border-b items-start justify-center p-2 relative transition-all duration-300 ${showDeleteButton ? 'bg-[#0075FF0F] pl-4' : 'pl-2'}`}
      style={{
        borderBottom: '1px solid #e0e0e0',
        padding: '10px 0',
      }}
      onMouseEnter={() => setShowDeleteButton(true)}
      onMouseLeave={() => setShowDeleteButton(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <ListItemAvatar className='ml-2'>
        <ProfileImageContainer
          height={48}
          width={48}
          textSize={'text-m'}
          rounded={'rounded-full'}
          imageUrl={profileImage}
          name={userInfo?.user_name || ''}
          imageType={userInfo?.user_type || 'PROVIDER'}
        />
      </ListItemAvatar>
      <div className='flex-grow flex flex-col'>
        <span
          className={`${notification.isRead ? 'font-normal' : 'font-bold'} text-sm mt-1 ml-1 mr-10`}
        >
          {notification.title}
        </span>

        <span className={`text-gray-500 text-right text-xs p-2`}>
          {formatDate(notification.timestamp)}
        </span>
      </div>
      {notification.actionTitle && (
        <a
          href={notification.actionLink}
          className='text-blue-500 ml-2 text-sm'
        >
          {notification.actionTitle}
        </a>
      )}
      <IconButton
        onClick={() => handleDelete(notification.id)}
        className={`m-3 absolute right-0 top-0 transition-transform duration-300 ${showDeleteButton ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'}`}
        size='small'
      >
        <Image
          className='hover:bg-secondary-100'
          src={trashIcon}
          alt='filter'
        />
      </IconButton>
    </ListItem>
  );
};

export default NotificationDrawerItem;
