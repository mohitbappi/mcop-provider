'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { accessTimeOutBg } from '../../../public/assets/images';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { ShiftTimeCounter } from './shiftTimeCounter';
import { CalendarDisplay } from './calendarDisplay';
import {
  useIsMobile,
  useIsSmallDesktop,
  useIsTablet,
} from '@/lib/appHooks/useIsMobile';

export const RightPane = () => {
  const t = useTranslations();
  const { userData } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();
  const { isSmallDesktop } = useIsSmallDesktop();

  return (
    <div
      className={`flex flex-col max-w-full md:w-2/3 mt-[40px] mx:mt-[60px] h-full w-full ${isMobile || isTablet || isSmallDesktop ? 'relative' : 'absolute right-0'}`}
    >
      <div className='absolute flex self-center'>
        <Image
          src={accessTimeOutBg}
          alt='accessTimeOutBg'
          className='xs:w-[330px] xs:h-[335px] sm:w-[676px] sm:h-[685px] mx:w-[924px] mx:h-[856px]'
        />
        <div className='bg-line-gradient-1 absolute self-center flex h-[7px] w-full md:mt-8 xs:mt-2' />
      </div>
      <div className='flex flex-col items-center p-4 mx:mt-[10px]'>
        <span className='font-normal xs:text-6 sm:text-[40px] md:text-[64px] text-textPrimary-100/70'>
          {t('yourNextCall')}
        </span>
        <span className='font-normal xs:text-6 sm:text-[40px] md:text-[64px] text-textPrimary-100/70'>
          {t('startsIn')}
        </span>
        <ShiftTimeCounter
          initialDaysOfWeek={userData?.daysOfWeek}
          startTime={userData?.startTime}
          endTime={userData?.endTime}
        />
        <CalendarDisplay
          startTime={userData?.startTime}
          endTime={userData?.endTime}
        />
      </div>
    </div>
  );
};
