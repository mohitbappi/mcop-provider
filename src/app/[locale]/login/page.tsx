'use client';

import Image from 'next/image';
import { loginIllustration } from '../../../../public/assets/images';
import { useTranslations } from 'next-intl';
import { InputField } from '@/components/inputField';
import { GradientButton } from '@/components/button';
import { useDispatch } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { LoginStateModel } from '@/lib/models/loginStateModel';
import { useSelector } from 'react-redux';
import {
  onHandleFieldChange,
  onLoginUser,
} from '@/lib/redux/loginSlice/loginSlice';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { OnboardingContainer } from '@/components/login/onboardingContainer';

const Login = () => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { email, password, isLoggedIn, loading } = useSelector<
    StoreType,
    LoginStateModel
  >((state) => state.loginReducer);
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn) {
      router.replace('/en/clinic/123/teams');
      setTimeout(() => window.location.reload(), 1000);
    }
  }, [isLoggedIn]);

  const handleChange = (key: string, val: string) => {
    dispatch(
      onHandleFieldChange({
        key: key,
        value: { error: '', value: val },
      }),
    );
  };

  const onSubmit = () => {
    dispatch(
      onLoginUser({
        email: {
          ...email,
          value: email.value.includes('@')
            ? email.value.toLowerCase()
            : email.value,
        },
        password,
      }),
    );
  };

  return (
    <OnboardingContainer>
      <>
        <Image
          src={loginIllustration}
          alt='loginIllustration'
          className='mb-6 ml-3'
          priority
        />
        <h1 className='font-exo2 font-bold text-textPrimary-100 text-[40px] mb-4'>
          {t('login')}
        </h1>
        <span className='font-exo2 font-normal text-textPrimary-100 text-base mb-8'>
          {t('withMyConnectAccount')}
        </span>
        <div className='w-3/4 flex flex-col gap-6'>
          <InputField
            label={`${t('username')}/${t('email')}`}
            onChange={(val: string) => handleChange('email', val)}
            value={email.value}
            errorMsg={email.error ? t(email.error) : ''}
            size='medium'
            hasError={password.error === 'pleaseEnterValidEmailPassword'}
          />
          <InputField
            label={t('password')}
            onChange={(val: string) => handleChange('password', val)}
            value={password.value}
            errorMsg={password.error ? t(password.error) : ''}
            type='password'
            size='medium'
          />
          <span
            onClick={() => router.push('forgot-password')}
            className='cursor-pointer font-exo2 font-normal text-textPrimary-100 text-sm self-end'
          >
            {t('forgotYourPassword')}
          </span>
        </div>
        <GradientButton
          label={t('login')}
          onClick={onSubmit}
          className='w-full xs:w-3/4 sm:w-[144px] lg:w-[144px] mt-6'
          loading={loading}
        />
      </>
    </OnboardingContainer>
  );
};

export default Login;
