import { ProfileImageContainer } from '@/components/profileImageContainer';
import { copy, email, tick } from '../../../../public/assets/images';
import { PersonalDetail } from './personalDetail';
import Image from 'next/image';
import { DemographicsCardProps } from '@/lib/models/demographicsCard';
import { useTranslations } from 'next-intl';
import {
  appendEllipses,
  copyToClipboard,
  openEmailClient,
} from '@/utils/helpers';
import { useState } from 'react';
import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';

export const DemographicsCard = (props: DemographicsCardProps) => {
  const t = useTranslations();
  const {
    name,
    gender,
    age,
    mobile,
    email: emailAddress,
    profileImage,
  } = props;
  const [copied, setCopied] = useState(false);

  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();

  const copyClipboard = async () => {
    const isCopied = await copyToClipboard(mobile);
    setCopied(isCopied);

    setTimeout(() => {
      setCopied(false);
    }, 3000);
  };

  return (
    <div
      className='flex flex-col sm:flex-row border-solid sm:items-center justify-start border-[1px] border-borderColor rounded-lg  
    sm:h-[216px] pb-4 pl-2 pr-2 sm:pl-20 mx:pl-16 pt-2 sm:pt-0'
    >
      <div className='flex justify-center items-center'>
        <ProfileImageContainer
          height={isMobile ? 60 : 152}
          rounded='rounded-full'
          width={isMobile ? 60 : 152}
          imageUrl={profileImage}
          name={name}
          imageType='PATIENT'
        />
      </div>
      <div className='flex flex-col ml-4 sm:ml-[53px] mt-4 sm:mt-0'>
        <div className='flex items-center'>
          <PersonalDetail
            label={t('name')}
            value={name}
          />
        </div>
        <div className='flex justify-between pr-[109px]'>
          <div className='flex flex-col item-start justify-between'>
            <PersonalDetail
              label={t('gender')}
              value={gender}
              className={'mr-[82px]'}
            />
            <div className='flex'>
              <span className='font-exo2 text-sm font-medium text-textSecondary-100 mr-2'>
                {t('mobile')}
              </span>
              <Image
                className='cursor-pointer'
                onClick={copyClipboard}
                src={copied ? tick : copy}
                alt='copy'
                height={24}
                width={24}
              />
            </div>
            <span className='font-exo2 text-sm font-medium text-textPrimary-100 w-[110px]'>
              {mobile}
            </span>
          </div>
          <div className='flex flex-col items-start'>
            <PersonalDetail
              label={t('age')}
              value={age}
            />
            <div className='flex flex-col'>
              <div className='flex'>
                <span className='font-exo2 text-sm font-medium text-textSecondary-100 mr-2'>
                  {t('email')}
                </span>
                <Image
                  src={email}
                  alt='email'
                  height={24}
                  width={24}
                  className='cursor-pointer'
                  onClick={() => openEmailClient(email)}
                />
              </div>
              <span className='font-exo2 text-sm font-medium text-textPrimary-100 pr-2'>
                {appendEllipses(emailAddress ?? '', isMobile ? 12 : 20) ?? '-'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
