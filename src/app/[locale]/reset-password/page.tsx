'use client';

import { OnboardingContainer } from '@/components/login/onboardingContainer';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import {
  arrow,
  forgotPassword,
  resetPasswordAnim,
} from '../../../../public/assets/images';
import { InputField } from '@/components/inputField';
import { GradientButton } from '@/components/button';
import { useForm } from 'react-hook-form';
import {
  ResetPasswordSchemaFormDataType,
  resetPasswordSchema,
} from '@/components/onboarding/validationSchema/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  checkPasswordValidation,
  passwordValidationsArr,
} from '@/lib/redux/onboardingSlice/onboardingSlice';
import { Success } from '@/components/onboarding/success';
import {
  resetProviderPassword,
  validateUserCode,
} from '@/utils/resetPasswordUtils';
import { useRouter } from 'next/navigation';

const ResetPasswordPage = () => {
  const t = useTranslations();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    getValues,
    setError,
    setValue,
  } = useForm<ResetPasswordSchemaFormDataType>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });
  const router = useRouter();
  const searchParams = useSearchParams();
  const uniqueCode = searchParams.get('code');
  const { confirmPassword, password } = getValues();
  const [codeExpire, setCodeExpire] = useState(false);
  const [passwordValidations, setPasswordValidations] = useState(
    passwordValidationsArr,
  );
  const [resetPasswordObj, setResetPasswordObj] = useState({
    apiToken: '',
    secretUrl: '',
    code: '',
  });

  const [resetPasswordSuccess, setResetPasswordSuccess] = useState(false);
  const [loadingButton, setLoadingButton] = useState(false);

  useEffect(() => {
    if (uniqueCode) {
      validateUserCode(uniqueCode)
        .then((resp) => {
          setResetPasswordObj({
            apiToken: resp.apiToken,
            secretUrl: resp.secretUrl,
            code: uniqueCode,
          });
        })
        .catch((e) => setCodeExpire(true));
    }
  }, [uniqueCode]);

  useEffect(() => {
    if (password) {
      setValue('password', password);
      const passwordVals = checkPasswordValidation(
        passwordValidations,
        password,
      );
      setPasswordValidations(passwordVals);
    }
  }, [password]);

  const onSubmit = (credentials: ResetPasswordSchemaFormDataType) => {
    if (credentials) {
      setLoadingButton(true);
      resetProviderPassword(
        resetPasswordObj.code,
        resetPasswordObj.apiToken,
        resetPasswordObj.secretUrl,
        credentials.confirmPassword,
      ).then((resp) => {
        if (resp?.success) {
          setResetPasswordSuccess(true);
          setLoadingButton(false);
        }
      });
    }
  };

  useEffect(() => {
    if (password && password === confirmPassword) {
      setError('confirmPassword', { message: '' });
    } else if (password && confirmPassword && password !== confirmPassword) {
      setError('confirmPassword', { message: 'Password does not match' });
    }
  }, [password, confirmPassword]);

  return (
    <OnboardingContainer>
      {codeExpire ? (
        <Success
          animFile={resetPasswordAnim}
          successMsg={t('resetPasswordExpired')}
          msgWidth='w-[500px]'
          secondaryCtaTitle={t('backToLogin')}
          secondaryCtaClick={() => router.push('login')}
        />
      ) : resetPasswordSuccess ? (
        <Success
          animFile={resetPasswordAnim}
          successMsg={t('passwordChangedSuccessfully')}
          msgWidth='w-[500px]'
          secondaryCtaTitle={t('backToLogin')}
          secondaryCtaClick={() => router.push('login')}
        />
      ) : (
        <div className='flex flex-col items-center relative mt-0 pt-0'>
          <Image
            src={forgotPassword}
            alt='forgotPassword'
          />
          <span className='mt-[52px] mx:mt-[22px] font-exo2 font-bold text-[32px] text-textPrimary-100'>
            {t('resetPassword')}
          </span>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className='flex flex-col'
          >
            <div className='flex gap-4 flex-col xs:mt-[50px] sm:mt-[50px] mt-[120px] mx:mt-[20px] lg:w-[452px] w-[300px] sm:w-[633px] mx:w-[300px] self-center mb-[68px] mx:mb-[20px]'>
              <InputField<ResetPasswordSchemaFormDataType>
                label={t('enterNewPassword')}
                onChange={(val: string) => {}}
                value={watch('password')}
                type='password'
                name='password'
                register={register}
                size='medium'
                success={!!(password && password === confirmPassword)}
              />
              
              <InputField<ResetPasswordSchemaFormDataType>
                label={t('confirmNewPassword')}
                onChange={(val: string) => {}}
                value={watch('confirmPassword')}
                errorMsg={t(errors.confirmPassword?.message)}
                type='password'
                name='confirmPassword'
                register={register}
                helperText={
                  password && password === confirmPassword
                    ? t('passwordsMatch')
                    : ''
                }
                size='medium'
                success={!!(password && password === confirmPassword)}
              />
              <div className='xs:mt-6 sm:mt-10 mx:mt-8'>
                <span className='font-exo2 font-normal text-sm text-textPrimary-100'>
                  {t('makeSurePasswordContains')}
                </span>
                {passwordValidations?.map((ele) => {
                  const { isValid, validation } = ele || {};

                  return (
                    <div className='mt-1 flex items-center'>
                      <Image
                        src={arrow}
                        alt='arrow'
                      />
                      <span
                        className={`font-exo2 font-normal text-sm ml-2 ${!!password ? (isValid ? 'text-green-100' : 'text-red-500') : 'text-textSecondary-100'}`}
                      >
                        {t(validation)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <GradientButton
              label={t('changePassword')}
              type='submit'
              loading={loadingButton}
              disabled={
                !(password && confirmPassword === password) ||
                passwordValidations?.filter((e) => e.isValid === false).length >
                  0
              }
              onClick={() => {}}
              className='w-[175px] xs:w-[175px] self-center'
            />
          </form>
        </div>
      )}
    </OnboardingContainer>
  );
};

export default ResetPasswordPage;
