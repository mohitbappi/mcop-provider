import Image from 'next/image';
import {
  myConnectLogo,
  mobileLogo,
  loginBg,
} from '../../../public/assets/images';
import { OnboardingContainerProps } from '@/lib/models/onboardingContainer';
import { useTranslations } from 'next-intl';

export const OnboardingContainer = (props: OnboardingContainerProps) => {
  const { children } = props || {};
  const t = useTranslations();

  return (
    <div className='relative min-h-screen flex'>
      <div className='hidden mx:flex mx:w-2/3 relative'>
        <Image
          src={loginBg}
          alt='loginBg'
          layout='fill'
          objectFit='cover'
          className='absolute inset-0 h-full'
        />
        <div className='relative flex-grow flex justify-center items-center'>
          <Image
            src={myConnectLogo}
            alt='myConnectLogo'
            className='w-[300px] h-[300px] xs:w-[200px] xs:h-[200px] sm:w-[250px] sm:h-[250px]'
          />

          <span
            className='absolute bottom-4
         m-auto text-gray-900 text-base font-exo2'
          >
            {t('poweredBy')}
            <span className='font-semibold'>{` ${t('concentra')}`}</span>
          </span>
        </div>
      </div>

      <div className='w-full relative mx:w-1/3 flex flex-col  items-center bg-white mx:p-6 xs:pt-0 sm:pt-0 xs:mt-[40px] sm:mt-[250px] mx:mt-[100px]'>
        {children}
        {/* Mobile Image for xs and sm screens */}
        <div className=' m-auto flex gap-8 absolute bottom-0 p-4 mx:hidden z-10 pb-6'>
          <Image
            src={mobileLogo}
            alt='mobileImage'
            className='w-[98px] h-[16px] sm:w-[108px] sm:h-[18px]'
          />
          <span className='xs:text-[10px] sm:text-[12px] font-exo2'>
            {t('poweredBy')}
            <span className='font-semibold'>{` ${t('concentra')}`}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
