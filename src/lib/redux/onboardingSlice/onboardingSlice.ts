import {
  OnboardingStateModel,
  PasswordValidations,
  UserData,
} from '@/lib/models/onboardingStateModel';

import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { openClient } from '@/lib/api/apolloConfig';
import {
  getS3SignedProfileUrlQuery,
  setProviderPasswordMutation,
  updateProviderMutation,
} from '@/lib/api/graphqlQueries/onboardingGql';
import { encryptPassword } from '@/utils/helpers';
import { pushProfilePhotoToS3 } from '@/utils/onboardingUtils';

export const onUpdateProvider = createAsyncThunk(
  'onboarding/updateProvider',
  async ({
    inviteCode,
    apiToken,
    input,
    profileImage,
  }: {
    inviteCode: string;
    apiToken: string;
    input: { firstName: string; lastName: string; bio: string };
    profileImage: File | null;
  }) => {
    let inputPayload = {
      first_name: input.firstName,
      last_name: input.lastName,
      bio: input.bio,
    } as any;

    try {
      if (profileImage) {
        const imageDataRes = await openClient.query({
          query: getS3SignedProfileUrlQuery,
          variables: {
            invite_code: inviteCode,
            api_token: apiToken,
            filename: profileImage?.name,
          },
        });
        const { signed_url: signedUrl, key } =
          imageDataRes.data?.getSignedProfileUrl || {};

        await pushProfilePhotoToS3(decodeURIComponent(signedUrl), profileImage);

        inputPayload = { ...inputPayload, profile_image: key };
      }

      const res = await openClient.mutate({
        mutation: updateProviderMutation,
        variables: {
          invite_code: inviteCode,
          api_token: apiToken,
          input: inputPayload,
        },
      });

      if (res.data) {
        return null;
      } else {
        return null;
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onSetPassword = createAsyncThunk(
  'onboarding/setPassword',
  async ({
    inviteCode,
    apiToken,
    userName,
    password,
    secretUrl,
  }: {
    inviteCode: string;
    apiToken: string;
    userName: string;
    password: string;
    secretUrl: string;
  }) => {
    try {
      const response = await fetch(decodeURIComponent(secretUrl));
      const secretKey = await response.text();
      const encryptedPassword = encryptPassword(password, secretKey);

      const res = await openClient.mutate({
        mutation: setProviderPasswordMutation,
        variables: {
          invite_code: inviteCode,
          api_token: apiToken,
          username: userName,
          password: encryptedPassword,
        },
        errorPolicy: 'all',
      });

      if (res.errors?.length) {
        const error = res.errors?.[0] as any;
        if (error?.errorType === 'DUPLICATE_RECORD') {
          return { userNameError: 'userNameAlreadyExists' };
        }

        return { userNameError: 'otherError' };
      } else {
        return { userNameError: '' };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const passwordValidationsArr = [
  {
    validation: 'minimumCharacters',
    isValid: false,
  },
  {
    validation: 'atLeastNumber',
    isValid: false,
  },
  {
    validation: 'atLeastUppercase',
    isValid: false,
  },
  {
    validation: 'atLeastLowercase',
    isValid: false,
  },
  {
    validation: 'atLeastSpecial',
    isValid: false,
  },
];

const initialState: OnboardingStateModel = {
  firstName: '',
  lastName: '',
  role: '',
  bio: '',
  email: '',
  password: '',
  userName: '',
  loading: false,
  apiToken: '',
  inviteCode: '',
  code: '',
  profileImage: null,
  filledStep: 0,
  currentStep: 0,
  secretUrl: '',
  userNameError: '',
  passwordValidationsArr: passwordValidationsArr,
};

export const checkPasswordValidation = (
  passwordValidations: PasswordValidations[],
  password: string,
) => {
  let passwordValidationsArr = [...passwordValidations];

  if (password.length >= 8) {
    passwordValidationsArr[0] = {
      ...passwordValidationsArr[0],
      isValid: true,
    };
  } else {
    passwordValidationsArr[0] = {
      ...passwordValidationsArr[0],
      isValid: false,
    };
  }

  if (/.*\d.*/.test(password)) {
    passwordValidationsArr[1] = {
      ...passwordValidationsArr[1],
      isValid: true,
    };
  } else {
    passwordValidationsArr[1] = {
      ...passwordValidationsArr[1],
      isValid: false,
    };
  }

  if (/[A-Z]/.test(password)) {
    passwordValidationsArr[2] = {
      ...passwordValidationsArr[2],
      isValid: true,
    };
  } else {
    passwordValidationsArr[2] = {
      ...passwordValidationsArr[2],
      isValid: false,
    };
  }

  if (/[a-z]/.test(password)) {
    passwordValidationsArr[3] = {
      ...passwordValidationsArr[3],
      isValid: true,
    };
  } else {
    passwordValidationsArr[3] = {
      ...passwordValidationsArr[3],
      isValid: false,
    };
  }

  if (/[@!$%^&(*){.}!#?]/.test(password)) {
    passwordValidationsArr[4] = {
      ...passwordValidationsArr[4],
      isValid: true,
    };
  } else {
    passwordValidationsArr[4] = {
      ...passwordValidationsArr[4],
      isValid: false,
    };
  }

  return passwordValidationsArr;
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    onHandleFieldChange: (
      prevState,
      action: PayloadAction<{ key: string; value: string }>,
    ) => {
      const { key, value } = action.payload || {};
      let state = { ...prevState, [key]: value };

      if (key === 'password') {
        const updatedValidations = checkPasswordValidation(
          prevState.passwordValidationsArr,
          value,
        );

        state = { ...state, passwordValidationsArr: updatedValidations };
      }

      return state;
    },
    onSetUploadFile: (prevState, action: PayloadAction<File>) => {
      return { ...prevState, profileImage: action.payload };
    },
    onSetCurrentStep: (prevState, action: PayloadAction<number>) => {
      return { ...prevState, currentStep: action.payload };
    },
    onValidateUserInvitation: (prevState, action: PayloadAction<UserData>) => {
      return { ...prevState, ...action.payload };
    },
    onValidateUserCode: (prevState, action: PayloadAction<UserData>) => {
      return { ...prevState, ...action.payload };
    },
    onResetState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(onUpdateProvider.pending, (state) => {
        return { ...state, loading: true };
      })
      .addCase(onUpdateProvider.fulfilled, (state) => {
        return { ...state, loading: false, filledStep: 1, currentStep: 1 };
      })
      .addCase(onUpdateProvider.rejected, (state) => {
        return { ...state, loading: false };
      })
      .addCase(onSetPassword.pending, (state) => {
        return { ...state, loading: true };
      })
      .addCase(onSetPassword.fulfilled, (state, action) => {
        const { userNameError = '' } = action.payload || {};
        if (userNameError === 'otherError') {
          return { ...state, loading: false };
        }

        if (userNameError) {
          return { ...state, loading: false, userNameError };
        }

        return { ...state, loading: false, filledStep: 2, userNameError: '' };
      })
      .addCase(onSetPassword.rejected, (state) => {
        return { ...state, loading: false, userNameError: '' };
      });
  },
});

export const {
  onHandleFieldChange,
  onSetUploadFile,
  onResetState,
  onSetCurrentStep,
  onValidateUserInvitation,
  onValidateUserCode,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
