import { DrawerFooter, DrawerHeader } from '@/components/common/SideDrawer';
import Image from 'next/image';
import { honorHealth as logo } from '../../../public/assets/images';
import List from '@mui/material/List';
import { SIDE_BAR_MENU_OPTIONS } from '@/utils/constants';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import { ListItemIcon, SwipeableDrawer } from '@mui/material';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { hasPermissions } from '@/utils/helpers';

interface HamburgerDrawerProps {
  drawerOpen: boolean | undefined;
  toggleDrawer: () => void;
  setDrawerOpen: (open: boolean) => void;
}

export const HamburgerDrawer = ({
  drawerOpen,
  toggleDrawer,
  setDrawerOpen,
}: HamburgerDrawerProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const isCurrentPage = (path: string) => pathname.includes(path);

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );
  const isAccessTimeout = userData?.isAccessTimeout ?? false;

  return (
    <SwipeableDrawer
      anchor='left'
      open={drawerOpen}
      onClose={toggleDrawer}
      onOpen={toggleDrawer}
    >
      <DrawerHeader className='flex justify-between items-center z-[10000]'>
        <div className='flex items-center justify-center flex-grow mt-6'>
          <Image
            src={logo}
            alt='Logo'
            width={30}
            height={30}
          />
          {drawerOpen && (
            <div className='flex flex-col ml-2'>
              <span className='ml-2 text-xl font-bold text-[#27B86A]'>
                HonorHealth
              </span>
              <span className='ml-2 text-sm'>Health Care</span>
            </div>
          )}
        </div>
      </DrawerHeader>
      <List className='mt-6'>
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
          const isCurrent = isCurrentPage(`${item.path}`);
          return (
            <ListItem
              className='block'
              key={item.label}
              disablePadding
              onClick={() => {
                if (!isAccessTimeout) {
                  router.push(`/en/clinic/1/${item.path}`);
                  setDrawerOpen(false);
                }
              }}
            >
              <ListItemButton
                component='a'
                className={`min-h-[54px] rounded-xl ${drawerOpen ? 'w-auto justify-start' : 'justify-center'} ${drawerOpen && isCurrent && !isAccessTimeout ? 'bg-blue-50' : ''}`}
                disabled={isAccessTimeout}
              >
                <ListItemIcon
                  className={`justify-center ${drawerOpen ? 'mr-3' : ''}`}
                >
                  <Image
                    src={isCurrent && !isAccessTimeout ? item.icon_sel : item.icon}
                    alt={item.label}
                    width={22}
                    height={22}
                    loading='lazy'
                  />
                </ListItemIcon>
                {drawerOpen && (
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
          className='m-4'
          style={{ width: '100%' }}
        />
        <span className={`text-gray-500 text-xs`}>© Concentra 2023</span>
      </DrawerFooter>
    </SwipeableDrawer>
  );
};
