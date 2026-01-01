'use client';

import Welcome from '@/components/onboarding/welcome';
import Lottie from 'lottie-react';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { loaderAnim } from '../../../../public/assets/images';
import { validateUserInvitation } from '@/utils/onboardingUtils';
import { onValidateUserInvitation } from '@/lib/redux/onboardingSlice/onboardingSlice';

const UserOnboardingPage = () => {
  const searchParams = useSearchParams();
  const inviteCode = searchParams.get('code');
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState('');

  useEffect(() => {
    if (inviteCode) {
      getFirstName(inviteCode);
    }
  }, [inviteCode]);

  const getFirstName = async (inviteCode: string) => {
    const res = await validateUserInvitation(inviteCode);
    setFirstName(res?.firstName);

    dispatch(onValidateUserInvitation({ ...res }));
  };

  if (!firstName) {
    return (
      <div className='h-screen w-screen flex items-center justify-center bg-white'>
        <Lottie
          animationData={loaderAnim}
          loop={true}
          className='h-[300px] w-[300px]'
        />
      </div>
    );
  }

  return (
    <Welcome
      nextStep='user-onboarding/register'
      userName={firstName}
    />
  );
};

export default UserOnboardingPage;
