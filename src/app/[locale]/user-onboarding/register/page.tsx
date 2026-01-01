'use client';

import { OnboardingContainer } from '@/components/login/onboardingContainer';
import { ProfileForm } from '@/components/onboarding/profileForm';
import { SecurityForm } from '@/components/onboarding/securityForm';
import { Success } from '@/components/onboarding/success';
import { useTranslations } from 'next-intl';
import { successAnim } from '../../../../../public/assets/images';
import { StepProgressBar } from '@/components/userRegistration/stepProgressBar';
import { OnboardingStateModel } from '@/lib/models/onboardingStateModel';
import { StoreType } from '@/lib/redux/store';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { onSetCurrentStep } from '@/lib/redux/onboardingSlice/onboardingSlice';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const UserRegisterPage = () => {
  const t = useTranslations();
  const { filledStep, currentStep } =
    useSelector<StoreType, OnboardingStateModel>(
      (state) => state.onboardingReducer,
    ) || {};
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    if (filledStep === 2) {
      setTimeout(() => {
        router.push('/en/login');
      }, 15000);
    }
  }, [filledStep]);

  return (
    <OnboardingContainer>
      {filledStep !== 2 && (
        <StepProgressBar
          steps={['profile', 'security']}
          currentStep={currentStep}
          filledStep={filledStep}
          onChangeStep={(ind) => dispatch(onSetCurrentStep(ind))}
        />
      )}
      {filledStep === 2 ? (
        <Success
          animFile={successAnim}
          successMsg={t('accountSetupComplete')}
          primaryCtaProps={{
            label: t('finish'),
            onClick: () => router.push('/en/login'),
          }}
        />
      ) : (
        <>
          {currentStep === 0 && <ProfileForm />}
          {currentStep === 1 && <SecurityForm />}
        </>
      )}
    </OnboardingContainer>
  );
};

export default UserRegisterPage;
