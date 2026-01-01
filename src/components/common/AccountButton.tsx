'use client';

import React, { useEffect, useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import { signOut } from 'aws-amplify/auth';
import { useClinic } from '@/lib/appHooks/useClinic';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { getUserSession, UserProps } from '@/utils/getUserSession';
import Logger from '@/lib/logger';
import AccountSkeleton from '@/components/common/AccountSkeleton';
import { AccountComponent } from '@/components/common/AccountComponent';
import { useDispatch } from 'react-redux';
import { onReset } from '@/lib/redux/globalSlice/globalSlice';

const logger = Logger.createLogger('LoginPage');
const settings = ['Sign Out'];

const AccountButton: React.FC = () => {
  const clinicId = useClinic();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [loading, setLoading] = useState(true);
  const [userInfo, setUserInfo] = useState<UserProps>();
  const dispatch = useDispatch();
  const router = useRouter();
  useEffect(() => {
    getSession();
  }, [router]);
  const path = usePathname();
  const search = useSearchParams();

  const getSession = async () => {
    const sessionProps = await getUserSession(path, search);
    if (sessionProps?.user) {
      setUserInfo(sessionProps.user);
      setLoading(false);
    }
  };

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = async (action: any) => {
    if (action == 'Sign Out') {
      await signOut();
      router.replace('/en/login');
      dispatch(onReset());
    }
    setAnchorEl(null);
  };
  return loading || !userInfo ? (
    <AccountSkeleton />
  ) : (
    <AccountComponent
      userInfo={userInfo}
      onClick={handleMenu}
      anchorEl={anchorEl}
      onClose={() => handleClose(undefined)}
      callbackFn={(setting) => (
        <MenuItem
          key={setting}
          onClick={() => handleClose(settings)}
        >
          <span className='text-center'>{setting}</span>
        </MenuItem>
      )}
    />
  );
};

export default AccountButton;
