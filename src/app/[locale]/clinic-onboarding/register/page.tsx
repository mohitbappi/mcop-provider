'use client';

import { OnboardingContainer } from '@/components/login/onboardingContainer';
import { StepProgressBar } from '@/components/userRegistration/stepProgressBar';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useRef } from 'react';
import { edit } from '../../../../../public/assets/images';
import { InputField } from '@/components/inputField';
import { getGenders } from '@/utils/addUserUtils';
import { GradientButton } from '@/components/button';
import { CustomDropdown } from '@/components/customDropdown';
import { Option } from '@/lib/models/customDropdown';

const ClinicRegisterPage = () => {
  const t = useTranslations();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const objectUrl = URL.createObjectURL(file);
    }
  };

  return (
    <OnboardingContainer>
      <div className='flex flex-col overflow-scroll'>
        <StepProgressBar
          steps={['practice', 'profile', 'security']}
          currentStep={1}
          filledStep={1}
          onChangeStep={() => {}}
        />
        <div className='mt-[107px] rounded-full flex self-center items-center justify-center relative h-[168px] w-[168px] bg-textSecondary-200 border-solid border-[1px] border-borderColor/30 shadow-innerShadow'>
          <span className='font-exo2 font-normal text-base text-textPrimary-100/50'>
            {t('addLogo')}
          </span>
          <Image
            src={edit}
            alt='edit'
            className='cursor-pointer absolute bottom-2 right-0'
            onClick={() => fileInputRef.current?.click()}
          />
        </div>
        <div className='flex flex-col lg:w-full w-[70%] my-[107px] self-center'>
          <InputField
            label={t('enterPracticeName')}
            onChange={(val: string) => {}}
            value={''}
          />
          <div className='mt-10' />
          <CustomDropdown
            label={t('enterLocation')}
            options={getGenders(t)}
            onSelectOption={(value: Option[]) => {}}
          />
        </div>
        <GradientButton
          label={t('next')}
          onClick={() => {}}
          className='w-[144px] xs:w-[144px] self-center'
        />
        <input
          type='file'
          accept={'image/*'}
          onChange={handleFileChange}
          ref={fileInputRef}
          className='hidden'
        />
      </div>
    </OnboardingContainer>
  );
};

export default ClinicRegisterPage;
