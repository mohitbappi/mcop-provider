import { SuccessProps } from '@/lib/models/successProps';
import { GradientButton } from '../button';
import Lottie from 'lottie-react';

export const Success = (props: SuccessProps) => {
  const {
    animFile,
    successMsg,
    primaryCtaProps,
    msgWidth = 'w-[309px]',
    secondaryCtaTitle,
    secondaryCtaClick,
  } = props || {};

  return (
    <div className='flex flex-col items-center justify-center h-full relative'>
      <Lottie
        animationData={animFile}
        loop={false}
        className='h-[104px] w-[104px]'
      />
      <span
        className={`mt-10 font-exo2 font-bold text-[40px] text-textPrimary-100 text-center ${msgWidth} break-words`}
      >
        {successMsg}
      </span>
      {!!primaryCtaProps && (
        <div className='mt-[96px]'>
          <GradientButton
            className='w-[144px] xs:w-[144px] self-center'
            {...primaryCtaProps}
          />
        </div>
      )}
      {!!secondaryCtaTitle && (
        <span
          onClick={() => secondaryCtaClick?.()}
          className='text-blue-100 font-semibold text-2xl font-exo2 cursor-pointer fixed bottom-[55px]'
        >
          {secondaryCtaTitle}
        </span>
      )}
    </div>
  );
};
