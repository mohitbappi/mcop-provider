'use client';

import * as React from 'react';
import { CSSObject, styled, Theme } from '@mui/material/styles';
import MuiDrawer, { DrawerProps as MuiDrawerProps } from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { DRAWER_WIDTH, SIDE_BAR_MENU_OPTIONS } from '@/utils/constants';
import {
  arrowLeft,
  arrowRight,
  honorHealth as logo,
} from '../../../public/assets/images';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { hasPermissions } from '@/utils/helpers';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';

export const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  position: 'relative', // Ensure the header is relative for absolute positioning of the button
}));

// Styled component for DrawerFooter
export const DrawerFooter = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '16px',
  marginTop: 'auto',
});
const openedMixin = (theme: Theme): CSSObject => ({
  width: DRAWER_WIDTH,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflow: 'visible',
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflow: 'visible',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  width: DRAWER_WIDTH,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  ...(open && {
    ...openedMixin(theme),
    '& .MuiDrawer-paper': {
      ...openedMixin(theme),
      transition: theme.transitions.create(['width', 'transform'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
      }),
    },
  }),
  ...(!open && {
    ...closedMixin(theme),
    '& .MuiDrawer-paper': {
      ...closedMixin(theme),
      transition: theme.transitions.create(['width', 'transform'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
      }),
    },
  }),
}));

const MyDrawer = (props: MuiDrawerProps & { onEntered?: () => void }) => {
  const { onEntered, ...drawerProps } = props;

  const handleTransitionEnd = (event: any) => {
    if (onEntered && event.propertyName === 'width') {
      onEntered();
    }
  };

  return (
    <Drawer
      {...drawerProps}
      PaperProps={{
        onTransitionEnd: handleTransitionEnd,
      }}
    />
  );
};
export default function SideDrawer(props: {
  isOpen: boolean;
  onDrawChange: any;
}) {
  const [showItemsLabels, setShowItemsLabels] = React.useState(false);

  const pathname = usePathname();
  const isCurrentPage = (path: string) => {
    return pathname.includes(path);
  };

  const handleDrawerClose = () => {
    let newState = !props.isOpen;
    setShowItemsLabels(false);
    props?.onDrawChange(newState);
  };
  const handleDrawerEntered = () => {
    if (props.isOpen) {
      setShowItemsLabels(true);
    }
  };
  const router = useRouter();

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );
  const isAccessTimeout = userData?.isAccessTimeout ?? false;

  return (
    <MyDrawer
      className='xs:hidden sm:hidden mx:block'
      onEntered={handleDrawerEntered}
      variant='permanent'
      open={props.isOpen}
    >
      <DrawerHeader className='flex justify-between items-center'>
        <div className={`flex items-center justify-center flex-grow`}>
          <Image
            src={logo}
            alt='Logo'
            width={30}
            height={30}
          />
          {props.isOpen && (
            <div className='flex flex-col ml-2'>
              <span className='ml-2 text-xl font-bold text-[#27B86A]'>
                HonorHealth
              </span>
              <span className='ml-2 text-sm'>Health Care</span>
            </div>
          )}
        </div>
      </DrawerHeader>
      <IconButton
        onClick={handleDrawerClose}
        className='icon-button flex bg-gray-300 hover:bg-blue-100 bg-opacity-80 items-center justify-center w-8 h-8 rounded-full focus:ring-opacity-50 absolute right-[-0.75rem] top-[4.25rem]'
      >
        {props.isOpen ? (
          <Image
            className='hover:invert'
            src={arrowLeft}
            alt='Logo'
            width={24}
            height={24}
          />
        ) : (
          <Image
            className='hover:invert'
            src={arrowRight}
            alt='Logo'
            width={24}
            height={24}
          />
        )}
      </IconButton>
      <List className={'mt-7'}>
        {SIDE_BAR_MENU_OPTIONS.map((item) => {
          if (
            !hasPermissions(
              userData?.role,
              item?.permissionKey ?? '',
              rolesConfig,
            )
          ) {
            return null;
          }
          let isCurrent = isCurrentPage(`${item.path}`);
          return (
            <ListItem
              className={`block`}
              key={item.label}
              disablePadding
              onClick={() => {
                if (!isAccessTimeout) {
                  router.push(`/en/clinic/1/${item.path}`);
                }
              }}
            >
              <ListItemButton
                component='a'
                className={`min-h-[54px] rounded-xl ${
                  props.isOpen ? 'w-auto justify-start' : 'justify-center'
                } ${props.isOpen && isCurrent && !isAccessTimeout ? 'bg-blue-50' : ''}`}
                disabled={isAccessTimeout}
              >
                <ListItemIcon
                  className={`justify-center ${props.isOpen ? 'mr-3' : ''}`}
                >
                  <Image
                    src={isCurrent && !isAccessTimeout ? `${item.icon_sel}` : `${item.icon}`}
                    alt={item.label}
                    width={22}
                    height={22}
                  />
                </ListItemIcon>
                {showItemsLabels && (
                  <ListItemText
                    primary={item.label}
                    className={`opacity-100 text-lg ${isCurrent && !isAccessTimeout ? 'text-blue-500' : 'text-gray-800'}`}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <DrawerFooter>
        <Divider
          className={'m-4'}
          style={{ width: '100%' }}
        />
        <span
          className={`${props.isOpen ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300 ease-in-out text-gray-500 text-xs`}
        >
          © Concentra 2023
        </span>
      </DrawerFooter>
    </MyDrawer>
  );
}
