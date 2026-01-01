'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { GradientButton } from '@/components/button';
import { useRouter } from 'next/navigation';
import { myConnectLogo, welcomeBg } from '../../../public/assets/images';
import { WelcomeProps } from '@/lib/models/welcome';

const Welcome = (props: WelcomeProps) => {
  const { userName, nextStep } = props || {};
  const t = useTranslations();
  const router = useRouter();

  return (
    <div className='flex h-screen w-screen relative'>
      <Image
        src={welcomeBg}
        alt='welcomeBg'
        className='h-screen w-screen'
        priority
      />
      <div className='flex absolute flex-col h-screen w-screen items-center justify-center'>
        <Image
          src={myConnectLogo}
          alt='myConnectLogo'
          height={139}
          width={144}
        />
        <span className='mt-[140px] font-exo2 font-normal text-textPrimary-100 text-[48px]'>
          {`${t('welcome')}${userName ? `, ${userName}` : ''}`}
        </span>
        <span className='mt-4 font-exo2 font-normal text-textPrimary-100 text-lg w-[319px] text-center mb-10'>
          {t('letsGetStartedSetupAccount')}
        </span>
        <GradientButton
          label={t('proceed')}
          onClick={() => (userName ? router.push(nextStep) : null)}
          className='w-[144px] xs:w-[144px]'
          disabled={!userName}
        />
        <span
          className='mt-[153px] font-exo2 font-normal text-lg text-textPrimary-100'
          onClick={() => router.push('login')}
        >
          {t('forExistingAccount')}
          <span className='cursor-pointer font-semibold text-blue-100'>{` ${t('login')}`}</span>
        </span>
      </div>
    </div>
  );
};

export default Welcome;
