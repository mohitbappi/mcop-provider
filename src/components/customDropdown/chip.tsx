import { ChipProps } from '@/lib/models/chip';
import Image from 'next/image';
import { close } from '../../../public/assets/images';

export const Chip = (props: ChipProps) => {
  const { label, onRemove, icon, hasWarning = false } = props || {};

  return (
    <div
      className={`bg-textSecondary-100/[0.06] rounded-[36px] border-solid border-[1px] ${hasWarning ? 'border-yellow-300/50' : 'border-borderColor'} h-6 flex items-center justify-center px-3`}
    >
      {!!icon && (
        <Image
          src={icon}
          alt='icon'
          className='mr-2 rounded-full'
          height={20}
          width={20}
        />
      )}
      <span className='font-exo2 text-textPrimary-100 font-normal text-xs'>
        {label}
      </span>
      <Image
        className='cursor-pointer ml-1'
        src={close}
        alt='close'
        height={20}
        width={20}
        onClick={onRemove}
      />
    </div>
  );
};
