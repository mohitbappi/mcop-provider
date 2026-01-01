import { HealthStatusComponentProps } from '@/lib/models/healthStatusComponent';
import { Trend } from '@/utils/enums';
import Image from 'next/image';
import { icRecoveryDown, icRecoveryUp } from '../../../../public/assets/images';

export const HealthParameter = (props: HealthStatusComponentProps) => {
  const { icon, label, percentValue, trend } = props || {};

  return (
    <div className='flex overflow-clip items-center pl-4 pr-4 mx:pl-6 mx:pr-6 py-4 border-solid border-borderColor border-t-0 border-l-0 border-r-[1px] md:border-r-0 border-b-0 md:border-b-[1px] md:w-[193px] md:pl-[23px] md:pr-[57px]'>
      <div className='hidden mx:flex'>
        <Image
          src={icon}
          alt='icon'
        />
      </div>
      <div className='ml-0 sm:ml-6 flex flex-col px-6 md:px-1'>
        <div className='flex mx:hidden'>
          <Image
            src={icon}
            alt='icon'
          />
        </div>
        <span className='font-exo2 font-normal text-sm text-textSecondary-100 mt-2 md:mt-0 overflow-clip'>
          {label}
        </span>
        <div className='flex items-center mt-2'>
          <span className='font-exo2 font-semibold text-xl text-textPrimary-100 mr-1'>
            {percentValue}
          </span>
          {trend !== undefined && (
            <Image
              src={trend === Trend.increase ? icRecoveryUp : icRecoveryDown}
              alt='trend'
            />
          )}
        </div>
      </div>
    </div>
  );
};
