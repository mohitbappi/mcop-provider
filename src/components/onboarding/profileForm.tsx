'use client';

import { useTranslations } from 'next-intl';
import { GradientButton } from '../button';
import { UploadPhoto } from './uploadPhoto';
import { InputField } from '../inputField';
import { useForm } from 'react-hook-form';
import { FormDataType, profileSchema } from './validationSchema/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch, useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { OnboardingStateModel } from '@/lib/models/onboardingStateModel';

import {
  onHandleFieldChange,
  onUpdateProvider,
} from '@/lib/redux/onboardingSlice/onboardingSlice';
import { useEffect } from 'react';

export const ProfileForm = () => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const {
    role,
    apiToken,
    inviteCode,
    loading,
    profileImage,
    bio: bioVal,
    firstName: firstNameVal,
    lastName: lastNameVal,
  } = useSelector<StoreType, OnboardingStateModel>(
    (state) => state.onboardingReducer,
  ) || {};
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    getValues,
    setValue,
  } = useForm<FormDataType>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      bio: '',
    },
  });
  const { bio, firstName, lastName } = getValues();

  useEffect(() => {
    setValue('bio', bioVal);
    setValue('firstName', firstNameVal);
    setValue('lastName', lastNameVal);
  }, []);

  const onSubmit = (credentials: FormDataType) => {
    if (credentials) {
      dispatch(
        onUpdateProvider({
          apiToken,
          input: getValues(),
          inviteCode,
          profileImage: profileImage,
        }),
      );

      dispatch(onHandleFieldChange({ key: 'firstName', value: firstName }));
      dispatch(onHandleFieldChange({ key: 'lastName', value: lastName }));
      dispatch(onHandleFieldChange({ key: 'bio', value: bio }));
    }
  };

  return (
    <div className='flex flex-col xs:overflow-y-auto'>
      <UploadPhoto
        title={t('addProfilePicture')}
        marginTop='mt-10 xs:mt-6'
      />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex flex-col'
      >
        <div className='flex flex-col xs:gap-2 gap-4 sm:w-[633px] lg:w-[452px] mx:w-[300px] self-center mx:my-4 my-10 xs:my-6'>
          <InputField<FormDataType>
            label={t('firstName')}
            onChange={(val: string) => {}}
            value={watch('firstName')}
            maxLength={40}
            register={register}
            errorMsg={t(errors.firstName?.message)}
            name='firstName'
            size='medium'
          />
        
          <InputField<FormDataType>
            label={t('lastName')}
            onChange={(val: string) => {}}
            value={watch('lastName')}
            maxLength={40}
            register={register}
            errorMsg={t(errors.lastName?.message)}
            name='lastName'
            size='medium'
          />
         
          <InputField<FormDataType>
            label={t('role')}
            onChange={(val: string) => {}}
            value={role}
            disabled
            size='medium'
          />
        
          <InputField<FormDataType>
            label={t('writeABio')}
            onChange={(val: string) => {}}
            value={watch('bio')}
            multiline
            name='bio'
            register={register}
            maxLength={500}
            errorMsg={t(errors.bio?.message)}
            size='medium'
          />
        </div>
        <GradientButton
          label={t('next')}
          type='submit'
          disabled={!(firstName && lastName && bio)}
          onClick={() => {}}
          className='w-[144px] xs:w-[144px] self-center'
          loading={loading}
        />
      </form>
    </div>
  );
};
