import Image from 'next/image';
import { EmptyViewProps } from '@/lib/models/emptyView';

export const EmptyView = (props: EmptyViewProps) => {
  const { className, desc, height, icon, title, width, isMobile } = props || {};

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <Image
        src={icon}
        alt={icon}
        width={width}
        height={height}
      />
      <span className='mt-[60px] font-exo2 font-semibold text-2xl text-textPrimary-100'>
        {title}
      </span>
      <span
        className={`mt-2.5 font-exo2 font-normal text-base text-textSecondary-100 text-center w-[377px] ${isMobile ? 'w-full' : 'w-[377px]'}`}
      >
        {desc}
      </span>
    </div>
  );
};
