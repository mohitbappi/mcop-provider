'use client';

import React from 'react';
import Menu from '@mui/material/Menu';
import IconButton from '@mui/material/IconButton';

import { UserProps } from '@/utils/getUserSession';
import Tooltip from '@mui/material/Tooltip';
import Logger from '@/lib/logger';
import { ProfileImageContainer } from '@/components/profileImageContainer';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';

const logger = Logger.createLogger('LoginPage');
const settings = ['Sign Out'];

interface AccountComponentProps {
  userInfo: UserProps;
  onClick: (event: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  onClose: () => Promise<void>;
  callbackFn: (setting: any) => React.ReactNode;
}

export const AccountComponent: React.FC<AccountComponentProps> = ({
  userInfo,
  onClick,
  anchorEl,
  onClose,
  callbackFn,
}) => {
  const { isMobile } = useIsMobile();
  return (
    <div className='flex flex-row mr-5 items-end'>
      <div className='flex flex-col text-gray-950 justify-center min-w-20 ml-4 mr-4 xs:hidden'>
        <span className='text-lg font-normal text-black text-right capitalize'>
          {userInfo?.fullName}
        </span>
        <div className='text-xs text-gray-500'>{userInfo?.email}</div>
      </div>
      <Tooltip title='Settings'>
        <IconButton
          className={'p-0'}
          size='large'
          edge='end'
          onClick={onClick}
          color='inherit'
        >
          <ProfileImageContainer
            height={isMobile ? 32 : 48}
            width={isMobile ? 32 : 48}
            textSize={'text-2xl xs:text-xs'}
            rounded={'rounded-xl flex'}
            imageUrl={userInfo?.picture ?? ''}
            name={userInfo?.fullName || ''}
          />
        </IconButton>
      </Tooltip>

      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        keepMounted
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        open={Boolean(anchorEl)}
        onClose={onClose}
      >
        {settings.map(callbackFn)}
      </Menu>
    </div>
  );
};
