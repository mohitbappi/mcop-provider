import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import {
  SecurityFormDataType,
  securitySchema,
} from './validationSchema/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { InputField } from '../inputField';
import Image from 'next/image';
import { arrow } from '../../../public/assets/images';
import { GradientButton } from '../button';
import { StoreType } from '@/lib/redux/store';
import { OnboardingStateModel } from '@/lib/models/onboardingStateModel';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import {
  onHandleFieldChange,
  onSetPassword,
} from '@/lib/redux/onboardingSlice/onboardingSlice';
import { useEffect } from 'react';

export const SecurityForm = () => {
  const t = useTranslations();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    getValues,
    setError,
    setValue,
  } = useForm<SecurityFormDataType>({
    resolver: zodResolver(securitySchema),
    defaultValues: {
      userName: '',
      password: '',
      confirmPassword: '',
    },
  });
  const { confirmPassword, password, userName } = getValues();
  const {
    passwordValidationsArr,
    secretUrl,
    userNameError,
    userName: userNameVal,
    password: passwordVal,
    apiToken,
    inviteCode,
    loading,
    email,
  } = useSelector<StoreType, OnboardingStateModel>(
    (state) => state.onboardingReducer,
  );
  const dispatch = useDispatch();

  useEffect(() => {
    if (password) {
      dispatch(onHandleFieldChange({ key: 'password', value: password }));
    }
  }, [password]);

  const onSubmit = (credentials: SecurityFormDataType) => {
    if (credentials) {
      const { password, userName } = credentials || {};
      dispatch(
        onSetPassword({
          apiToken,
          password,
          secretUrl,
          userName,
          inviteCode,
        }),
      );

      dispatch(onHandleFieldChange({ key: 'userName', value: userName }));
    }
  };

  useEffect(() => {
    setError('userName', { message: userNameError });
  }, [userNameError]);

  useEffect(() => {
    setValue('userName', userNameVal);
    setValue('password', passwordVal);
    setValue('confirmPassword', confirmPassword);

    return () => {
      dispatch(onHandleFieldChange({ key: 'password', value: '' }));
    };
  }, []);

  useEffect(() => {
    if (password && password === confirmPassword) {
      setError('confirmPassword', { message: '' });
    }
  }, [password, confirmPassword]);

  return (
    <div className='flex flex-col'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex flex-col'
      >
        <div className='flex flex-col gap-4 mx:mt-[25px] mt-[50px] sm:w-[633px] lg:w-[452px] mx:w-[300px] self-center mx:mb-[25px] mb-[68px]'>
          <InputField
            label={t('email')}
            onChange={(val: string) => {}}
            value={email}
            disabled
            type='email'
            size='medium'
          />
      
          <InputField<SecurityFormDataType>
            label={t('createUsername')}
            onChange={(val: string) => {}}
            value={watch('userName')}
            maxLength={40}
            register={register}
            errorMsg={t(errors.userName?.message)}
            name='userName'
            size='medium'
          />
         
          <InputField<SecurityFormDataType>
            label={t('createPassword')}
            onChange={(val: string) => {}}
            value={watch('password')}
            type='password'
            name='password'
            errorMsg={t(errors.password?.message)}
            register={register}
            size='medium'
            success={!!(password && password === confirmPassword)}
          />
          
          <InputField<SecurityFormDataType>
            label={t('confirmPassword')}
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
            {passwordValidationsArr?.map((ele) => {
              const { isValid, validation } = ele || {};

              return (
                <div className='mt-2 flex items-center'>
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
          label={t('save')}
          type='submit'
          loading={loading}
          disabled={
            !(
              userName &&
              password &&
              confirmPassword &&
              passwordValidationsArr?.every((e) => e.isValid)
            )
          }
          onClick={() => {}}
          className='w-[144px] xs:w-[144px] self-center'
        />
      </form>
    </div>
  );
};
