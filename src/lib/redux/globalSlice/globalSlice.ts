import {
  GlobalStateModel,
  LoggedInUserData,
  RolesConfig,
} from '@/lib/models/globalStateModel';
import { ToastType } from '@/utils/enums';
import { PayloadAction, createSlice } from '@reduxjs/toolkit';

const initialState: GlobalStateModel = {
  toast: {
    show: false,
    message: '',
    toastType: ToastType.error,
    callBack: () => {},
  },
  userData: null,
  rolesConfig: null,
  loader: true,
  surgerySchedulesSnoozeTime: null,
};

const globalSlice = createSlice({
  name: 'global',
  initialState,
  reducers: {
    setToastConfig: (
      prevState,
      action: PayloadAction<{
        message: string;
        show: boolean;
        toastType: ToastType;
        callBack?: () => void;
      }>,
    ) => {
      const state = { ...prevState };
      state.toast = { ...prevState.toast, ...action.payload };

      return state;
    },
    onSetUserDetails: (prevState, action: PayloadAction<LoggedInUserData>) => {
      return {
        ...prevState,
        userData: action.payload,
      };
    },
    onReset: () => initialState,
    onSetRolesConfig: (prevState, action: PayloadAction<RolesConfig>) => {
      return {
        ...prevState,
        rolesConfig: action.payload,
      };
    },
    onSetLoader: (prevState, action: PayloadAction<boolean>) => {
      return {
        ...prevState,
        loader: action.payload,
      };
    },
    setSurgerySchedulesSnoozeTime: (
      prevState,
      action: PayloadAction<number>,
    ) => {
      return {
        ...prevState,
        surgerySchedulesSnoozeTime: action.payload,
      };
    },
    clearSurgerySchedulesSnoozeTime: (prevState) => {
      return {
        ...prevState,
        surgerySchedulesSnoozeTime: null,
      };
    },
  },
});

export const {
  setToastConfig,
  onSetUserDetails,
  onReset,
  onSetRolesConfig,
  setSurgerySchedulesSnoozeTime,
  clearSurgerySchedulesSnoozeTime,
  onSetLoader,
} = globalSlice.actions;

export default globalSlice.reducer;
