'use client';

import Welcome from '@/components/onboarding/welcome';

const ClinicOnboardingPage = () => {
  return (
    <Welcome
      nextStep='clinic-onboarding/register'
      userName='Stacy'
    />
  );
};

export default ClinicOnboardingPage;
