import { Trend } from '@/utils/enums';
import Image from 'next/image';
import { icRecoveryDown, icRecoveryUp } from '../../../../public/assets/images';

export const SurgeryDataField = (props: any) => {
  const { label, value, className, trend } = props;
  
  return (
    <div className={`flex flex-col mb-4 ${className}`}>
      <div className='flex items-center mt-2'>
        <span className='font-exo2 whitespace-nowrap text-normal sm:text-xl font-bold text-textPrimary-100 line-clamp-1 max-w-[200px] mr-1'>
          {value}
        </span>
        {trend !== undefined && (
          <Image
            src={trend === Trend.increase ? icRecoveryUp : icRecoveryDown}
            alt='trend'
          />
        )}
      </div>

      <span className='font-exo2 text-sm font-medium text-textSecondary-100 mr-3 mt-0.5'>
        {label}
      </span>
    </div>
  );
};
