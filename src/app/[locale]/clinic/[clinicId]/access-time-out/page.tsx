'use client';

import { LeftPane } from '@/components/accessTimeOut/leftPane';
import { RightPane } from '@/components/accessTimeOut/rightPane';
import {
  useIsMobile,
  useIsSmallDesktop,
  useIsTablet,
} from '@/lib/appHooks/useIsMobile';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { StoreType } from '@/lib/redux/store';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';

const AccessTimeOutPage = () => {
  const { userData } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );
  const router = useRouter();

  if (!userData?.isAccessTimeout) {
    router.push('/en/clinic/1/teams');
  }

  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();
  const { isSmallDesktop } = useIsSmallDesktop();

  return isMobile || isTablet || isSmallDesktop ? (
    <div className='flex flex-col items-center h-screen w-full'>
      <RightPane />
      <LeftPane />
    </div>
  ) : (
    <div className='flex h-screen w-full'>
      <LeftPane />
      <RightPane />
    </div>
  );
};

export default AccessTimeOutPage;
