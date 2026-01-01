'use client';

import { OnboardingContainer } from '@/components/login/onboardingContainer';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { forgotPassword } from '../../../../public/assets/images';
import { InputField } from '@/components/inputField';
import { GradientButton } from '@/components/button';
import { useState } from 'react';
import { ResetLinkSent } from '@/components/onboarding/resetLinkSent';
import { useForm } from 'react-hook-form';
import {
  ForgotPasswordSchemaFormDataType,
  forgotPasswordSchema,
} from '@/components/onboarding/validationSchema/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { forgotProviderPassword } from '@/utils/resetPasswordUtils';

const ForgotPasswordPage = () => {
  const t = useTranslations();
  const [linkSent, setLinkSent] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    getValues,
    setError,
  } = useForm<ForgotPasswordSchemaFormDataType>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });
  const { email } = getValues();

  const onSubmit = (credentials: ForgotPasswordSchemaFormDataType) => {
    setButtonLoading(true);
    if (credentials) {
      forgotProviderPassword(credentials.email.toLowerCase());
      setLinkSent(true);
    }
  };
  return (
    <OnboardingContainer>
      <div className='flex flex-col items-center relative'>
        <Image
          src={forgotPassword}
          alt='forgotPassword'
          className='ml-10'
        />
        <span className='mt-[35px] font-exo2 font-bold text-[40px] text-textPrimary-100'>
          {t('forgotPassword')}
        </span>
        {linkSent ? (
          <ResetLinkSent email={email} />
        ) : (
          <>
            <span className='mt-4 font-exo2 font-normal text-base text-textPrimary-100'>
              {t('weSendPasswordResetLink')}
            </span>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className='flex flex-col'
            >
              <div className='flex flex-col mt-[84px] lg:w-[452px] w-[300px] self-center mb-10'>
                <InputField<ForgotPasswordSchemaFormDataType>
                  label={t('enterYourEmail')}
                  onChange={(val: string) => {}}
                  value={watch('email')}
                  register={register}
                  errorMsg={t(errors.email?.message)}
                  name='email'
                  type='email'
                  size='medium'
                  maxLength={50}
                />
              </div>
              <GradientButton
                label={t('getResetLink')}
                type='submit'
                onClick={() => {}}
                loading={buttonLoading}
                className='w-[154px] xs:w-[154px] self-center mb-[100px]'
                disabled={!email}
              />
            </form>
          </>
        )}
        <span
          onClick={() => router.push('login')}
          className='absolute bottom-8 font-exo2 font-semibold text-base text-blue-100 cursor-pointer'
        >
          {t('backToLogin')}
        </span>
      </div>
    </OnboardingContainer>
  );
};

export default ForgotPasswordPage;
