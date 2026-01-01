'use client';

import * as React from 'react';
import { useState } from 'react';
import Toolbar from '@mui/material/Toolbar';
import { styled } from '@mui/material/styles';
import MuiAppBar from '@mui/material/AppBar';
import { AppBarProps as MuiAppBarProps } from '@mui/material/AppBar/AppBar';
import AccountButton from '@/components/common/AccountButton';
import Logger from '@/lib/logger';
import { Icon } from '@mui/material';
import { hamburger, verticalLine } from '../../../public/assets/images';
import Image from 'next/image';
import useMediaQuery from '@mui/material/useMediaQuery';
import NotificationDrawer from '@/components/notifications/NotificationDrawer';
import IconButton from '@mui/material/IconButton';
import { HamburgerDrawer } from '@/components/common/HamburgerDrawer';
import { useIsTablet } from '@/lib/appHooks/useIsMobile';

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const logger = Logger.createLogger('LoginPage');
const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})<AppBarProps>(({ theme, open }) => ({
  zIndex: 10,
  width: '100%',
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
}));

export default function MainHeader() {
  const isMobile = useMediaQuery('(max-width:1024px)');
  const { isTablet } = useIsTablet();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <>
      <AppBar
        className={'bg-white z-[11]'}
        position='fixed'
      >
        <Toolbar
          className={'p-0'}
          disableGutters
        >
          {/*{!isMobile && <AdbIcon className='hidden md:flex mr-1' />}*/}
          {isMobile && (
            <IconButton>
              <Image
                src={hamburger}
                alt='hamburger'
                width={isTablet ? 30 : 26}
                height={isTablet ? 30 : 26}
                loading='lazy'
                className=''
                onClick={toggleDrawer}
              />
            </IconButton>
          )}
          <div className='ml-auto flex items-center'>
            <NotificationDrawer />
            {!isMobile && (
              <>
                <Icon>
                  <Image
                    src={verticalLine}
                    alt='Vertical Line'
                    loading='lazy'
                  />
                </Icon>
                <AccountButton />
              </>
            )}
            {isMobile && <AccountButton />}
          </div>
        </Toolbar>
      </AppBar>
      <HamburgerDrawer
        drawerOpen={drawerOpen}
        toggleDrawer={toggleDrawer}
        setDrawerOpen={setDrawerOpen}
      />
    </>
  );
}
