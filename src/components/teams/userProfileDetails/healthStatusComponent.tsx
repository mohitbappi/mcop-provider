import { HealthStatusComponentProps } from '@/lib/models/healthStatusComponent';
import { Trend } from '@/utils/enums';
import Image from 'next/image';
import { icRecoveryDown, icRecoveryUp } from '../../../../public/assets/images';

export const HealthStatusComponent = (props: HealthStatusComponentProps) => {
  const {
    icon,
    label,
    percentValue,
    trend,
    hasRightBorder = false,
    hasBottomBorder = true,
  } = props || {};

  return (
    <div
      className={`flex overflow-clip items-center pl-6 xs:pl-2 h-[74px] w-1/2 border-solid border-borderColor border-t-0 border-l-0 ${hasBottomBorder ? 'border-b-[1px]' : 'border-b-0'} ${hasRightBorder ? 'border-r-[1px]' : 'border-r-0'}`}
    >
      <Image
        src={icon}
        alt='icon'
      />
      <div className='ml-4 flex flex-col'>
        <span className='font-exo2 font-normal text-base text-textPrimary-100 overflow-clip'>
          {label}
        </span>
        <div className='flex items-center mt-2'>
          <span className='font-exo2 font-bold text-base text-textPrimary-100 mr-1'>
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
