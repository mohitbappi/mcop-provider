'use client';

import { getUserSession } from '@/utils/getUserSession';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { PropsWithChildren, useEffect, useState } from 'react';
import { Amplify } from 'aws-amplify';
import { AWS_CONFIG } from '@/aws-config';
import { Alert, Snackbar } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import {
  GlobalStateModel,
  LoggedInUserData,
} from '@/lib/models/globalStateModel';
import {
  checkAccessTimeout,
  getQueryParams,
  getToastType,
} from '@/utils/helpers';
import {
  onSetLoader,
  onSetRolesConfig,
  onSetUserDetails,
  setToastConfig,
} from '@/lib/redux/globalSlice/globalSlice';
import { ToastType } from '@/utils/enums';
import { DUMMY_CLINIC_ID } from '@/utils/constants';
import { getProviderDetails } from '@/utils/editUserUtils';

const AuthProvider = ({ children }: PropsWithChildren<any>) => {
  const router = useRouter();
  const { toast } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );
  const [openToast, setOpenToast] = useState(false);
  const dispatch = useDispatch();
  const path = usePathname();
  const search = useSearchParams();

  useEffect(() => {
    setOpenToast(toast.show);
  }, [toast.show]);

  useEffect(() => {
    Amplify.configure(AWS_CONFIG);
    getSession();
  }, [router]);

  const getSession = async () => {
    const sessionProps = await getUserSession(path, search);
    const queryParams = getQueryParams(search);

    if (sessionProps?.accessToken) {
      const { email, fullName, id, picture, username, pId, groups } =
        sessionProps.user || {};

      const { isSubstitute, schedule } = await getProviderDetails(id ?? '');
      const { startTime, endTime, daysOfWeek } = schedule || {};

      const isAccessTimeout = checkAccessTimeout(
        daysOfWeek,
        startTime,
        endTime,
        isSubstitute,
      );

      dispatch(
        onSetUserDetails({
          email,
          fullName,
          userName: username,
          profile: picture,
          userId: id,
          pId,
          role: groups && groups[0],
          isAccessTimeout,
          daysOfWeek,
          startTime,
          endTime,
        } as LoggedInUserData),
      );

      const res = await fetch('/api/getConfig');
      const resData = await res.json();

      if (resData) {
        dispatch(onSetRolesConfig(resData?.rolesConfig ?? {}));
      }

      setTimeout(() => dispatch(onSetLoader(false)), 1000);

      if (isAccessTimeout) {
        router.push('access-time-out');
        return;
      } else if (!path.includes('clinic')) {
        router.push(`/en/clinic/${DUMMY_CLINIC_ID}/teams`);
        return;
      }

      router.push(`${path}${queryParams}`);
    } else {
      router.push(sessionProps?.redirect?.destination);
    }
  };

  return (
    <div>
      <Snackbar
        open={openToast}
        autoHideDuration={5000}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        onClose={() => {
          setOpenToast(false);
          setTimeout(() => {
            dispatch(
              setToastConfig({
                message: '',
                show: false,
                toastType: ToastType.error,
              }),
            );
          }, 1000);
        }}
      >
        <Alert
          severity={getToastType(toast.toastType)}
          variant='filled'
          className='rounded-lg font-exo2'
        >
          {toast.message}
        </Alert>
      </Snackbar>
      {children}
    </div>
  );
};

export default AuthProvider;
