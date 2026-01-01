import { FieldType, LoginStateModel } from '@/lib/models/loginStateModel';
import { EMAIL_USERNAME_REGEX } from '@/utils/constants';
import { RegexType } from '@/utils/enums';
import { getRegex } from '@/utils/validatorUtils';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { signIn } from 'aws-amplify/auth';

export const onLoginUser = createAsyncThunk(
  'login/loginUser',
  async ({ email, password }: { email: FieldType; password: FieldType }) => {
    let emailError = '';
    let passwordError = '';
    let isLoggedIn = false;
    if (!getRegex(RegexType.blankText).test(password.value)) {
      passwordError = 'passwordRequired';
    }

    emailError = email.value
      ? EMAIL_USERNAME_REGEX.test(email.value)
        ? ''
        : 'enterValidUsernameEmail'
      : 'emailUsernameRequired';

    if (passwordError || emailError) {
      return {
        email: { ...email, error: emailError },
        password: { ...password, error: passwordError },
        isLoggedIn,
      };
    }

    try {
      const { isSignedIn } = await signIn({
        username: email.value,
        password: password.value,
      });

      if (isSignedIn) {
        isLoggedIn = true;
      }
    } catch (e) {
      passwordError = 'pleaseEnterValidEmailPassword';
    }

    return {
      email,
      password: { ...password, error: passwordError },
      isLoggedIn,
    };
  },
);

const initialState: LoginStateModel = {
  email: { value: '', error: '' },
  password: { value: '', error: '' },
  isLoggedIn: false,
  loading: false,
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    onHandleFieldChange: (
      prevState,
      action: PayloadAction<{ key: string; value: FieldType }>,
    ) => {
      const { key, value } = action.payload || {};
      const state = { ...prevState, [key]: value };

      return state;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(onLoginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(onLoginUser.fulfilled, (state, action) => {
        const { email, password, isLoggedIn } = action.payload || {};

        return {
          ...state,
          email,
          password,
          loading: false,
          isLoggedIn,
        };
      })
      .addCase(onLoginUser.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { onHandleFieldChange } = loginSlice.actions;

export default loginSlice.reducer;
