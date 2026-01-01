import { AddUserStateModel } from '@/lib/models/addUserStateModel';
import { FormFields, ProviderRoleTypes, ToastType } from '@/utils/enums';
import { createSlice } from '@reduxjs/toolkit';
import { PayloadAction } from '@reduxjs/toolkit/react';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { adminClient, client, providerClient } from '@/lib/api/apolloConfig';
import { getPhysiciansParser } from '@/lib/redux/addUserSlice/getPhysiciansParser';
import {
  addPatientMutation,
  addProviderMutation,
  getPatientsQuery,
  getPhysiciansQuery,
} from '@/lib/api/graphqlQueries/addUserGql';
import { getPatientsParser } from '@/lib/redux/addUserSlice/getPatientsParser';
import { FetchResult } from '@apollo/client';
import { store } from '@/lib/redux/store';
import { setToastConfig } from '@/lib/redux/globalSlice/globalSlice';
import { getRequestPayload, onUpdateState } from '@/utils/addUserUtils';
import { getProviderRoles } from '@/utils/helpers';

export const onFetchPhysicians = createAsyncThunk(
  'addUser/fetchPhysicians',
  async ({
    offset,
    limit,
    search,
    providerType = ProviderRoleTypes.physician,
    isTeamsFilter = false,
  }: {
    offset: number;
    limit: number;
    search?: string;
    providerType?: ProviderRoleTypes;
    isTeamsFilter?: boolean;
  }) => {
    const role = getProviderRoles(providerType);

    try {
      const res = await providerClient.query({
        query: getPhysiciansQuery,
        variables: {
          offset,
          limit,
          active_status: 'ACTIVE',
          provider_type: isTeamsFilter ? ProviderRoleTypes.physician : role,
          search,
          order_by: 'name',
        },
      });

      if (res.data) {
        const { data, offset, totalCount } = await getPhysiciansParser(
          res.data.getProviders,
        );
        const physicians = data.map((ele) => ({
          label: `${ele.firstName} ${ele.lastName}`,
          id: ele.providerId,
          icon: ele.profileImage,
        }));

        return {
          offset,
          isLoading: false,
          paginationLoading: false,
          physicians,
          totalCount,
          searchVal: search ?? '',
        };
      } else {
        return {
          isLoading: false,
          paginationLoading: false,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchPatients = createAsyncThunk(
  'addUser/fetchPatients',
  async ({
    offset,
    limit,
    search,
  }: {
    offset: number;
    limit: number;
    search?: string;
  }) => {
    try {
      const res = await client.query({
        query: getPatientsQuery,
        variables: {
          offset,
          limit,
          active_status: 'ACTIVE',
          search,
          order_by: 'patient_name',
        },
      });

      if (res.data) {
        const { data, offset, totalCount } = await getPatientsParser(
          res.data.getPatients,
        );
        const patients = data.map((ele) => ({
          label: ele.patientName,
          id: ele.patientId,
          icon: ele.profileImage,
        }));

        return {
          patientsOffset: offset,
          isLoading: false,
          patientsPaginationLoading: false,
          patientsList: patients,
          patientsTotalCount: totalCount,
          patientsSearchVal: search ?? '',
        };
      } else {
        return {
          isLoading: false,
          patientsPaginationLoading: false,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onAddUser = createAsyncThunk(
  'addUser/addPatient',
  async (
    {
      userRole,
      prevState,
    }: {
      userRole: ProviderRoleTypes;
      prevState: AddUserStateModel;
    },
    { rejectWithValue },
  ) => {
    try {
      const { isValid, updatedState } = onUpdateState(userRole, prevState);

      if (isValid.some((ele) => ele === false)) {
        return updatedState;
      } else {
        const payload = getRequestPayload(userRole, prevState);
        let res: FetchResult<any> = {};

        if (userRole === ProviderRoleTypes.patient) {
          res = await adminClient.mutate({
            mutation: addPatientMutation,
            variables: { patient_attributes: payload },
          });
        } else {
          res = await providerClient.mutate({
            mutation: addProviderMutation,
            variables: {
              input: payload,
              provider_type: userRole,
            },
          });
        }

        if (res.data) {
          store.dispatch(
            setToastConfig({
              message: 'User created successfully',
              show: true,
              toastType: ToastType.success,
            }),
          );

          return true;
        } else if (res.errors?.length) {
          store.dispatch(
            setToastConfig({
              message: res.errors?.[0]?.message,
              show: true,
              toastType: ToastType.error,
            }),
          );
        }
      }
    } catch (error: any) {
      if (error.graphQLErrors && error.graphQLErrors.length > 0) {
        const graphQLError = error.graphQLErrors[0];
        if (graphQLError) {
          const errorType = graphQLError.errorType;

          if (errorType) {
            return rejectWithValue({ errorType });
          }
        }
      }

      throw error;
    }
  },
);

const updateState = (
  prevState: AddUserStateModel,
  key: FormFields,
  value: string,
): AddUserStateModel => {
  const fieldName = FormFields[key] as keyof AddUserStateModel;
  const updatedField = {
    ...prevState[fieldName],
    value: value,
    errorMessage: '',
  };

  return {
    ...prevState,
    [fieldName]: updatedField,
  };
};

const initialState: AddUserStateModel = {
  firstName: {
    value: '',
    errorMessage: '',
    key: FormFields.firstName,
  },
  lastName: {
    value: '',
    errorMessage: '',
    key: FormFields.lastName,
  },
  gender: {
    value: '',
    errorMessage: '',
    key: FormFields.gender,
  },
  dob: {
    value: '',
    errorMessage: '',
    key: FormFields.dob,
  },
  email: {
    value: '',
    errorMessage: '',
    key: FormFields.email,
  },
  contactNumber: {
    value: '',
    errorMessage: '',
    key: FormFields.contactNumber,
  },
  emergencyContactName: {
    value: '',
    errorMessage: '',
    key: FormFields.emergencyContactName,
  },
  emergencyContactNumber: {
    value: '',
    errorMessage: '',
    key: FormFields.emergencyContactNumber,
  },
  surgeryType: {
    value: '',
    errorMessage: '',
    key: FormFields.surgeryType,
  },
  surgeryLocation: {
    value: '',
    errorMessage: '',
    key: FormFields.surgeryLocation,
  },
  surgeon: {
    value: '',
    errorMessage: '',
    key: FormFields.surgeon,
  },
  surgeryDate: {
    value: '',
    errorMessage: '',
    key: FormFields.surgeryDate,
  },
  assignPatients: {
    value: '',
    errorMessage: '',
    key: FormFields.assignPatients,
  },
  pocAssignedUnder: {
    value: '',
    errorMessage: '',
    key: FormFields.pocAssignedUnder,
  },
  practice: {
    value: '',
    errorMessage: '',
    key: FormFields.practice,
  },
  assignSubordinates: {
    value: '',
    errorMessage: '',
    key: FormFields.assignSubordinates,
  },
  shiftDays: {
    value: '',
    errorMessage: '',
    key: FormFields.shiftDays,
  },
  shiftStartTime: {
    value: '',
    errorMessage: '',
    key: FormFields.shiftStartTime,
  },
  shiftEndTime: {
    value: '',
    errorMessage: '',
    key: FormFields.shiftEndTime,
  },
  substitutingFor: {
    value: '',
    errorMessage: '',
    key: FormFields.substitutingFor,
  },
  userState: {
    isLoading: false,
    offset: 0,
    limit: 10,
    totalCount: 0,
    physicians: [],
    paginationLoading: false,
    isUserCreated: false,
    isAddUserLoading: false,
    searchVal: '',
    patientsOffset: 0,
    patientsTotalCount: 0,
    patientsLimit: 0,
    patientsList: [],
    patientsPaginationLoading: false,
    patientsSearchVal: '',
    isSubstitute: false,
    isAdmin: false,
  },
};

const addUser = createSlice({
  name: 'addUser',
  initialState,
  reducers: {
    onHandleChange: (
      prevState,
      action: PayloadAction<{ key: FormFields; value: string }>,
    ) => {
      const { key, value } = action.payload;
      const updatedState = updateState(prevState, key, value);

      return updatedState;
    },
    onClearAllFields: () => initialState,
    onUpdateIsSubstitute: (prevState, action: PayloadAction<boolean>) => {
      const state = {
        ...prevState,
        userState: {
          ...prevState.userState,
          isSubstitute: action.payload,
        },
      };

      return state;
    },
    onUpdateIsAdmin: (prevState, action: PayloadAction<boolean>) => {
      const state = {
        ...prevState,
        userState: {
          ...prevState.userState,
          isAdmin: action.payload,
        },
      };

      return state;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(onFetchPhysicians.pending, (state, action) => {
        const { offset, search } = action.meta.arg || {};

        state.userState.isLoading = !search && offset === 0;
        state.userState.paginationLoading = offset > 0;
      })
      .addCase(onFetchPhysicians.fulfilled, (state, action) => {
        const { offset } = action.meta.arg || {};
        const physicians = [...state.userState.physicians];

        state.userState = {
          ...state.userState,
          ...action.payload,
          physicians:
            offset === 0
              ? action.payload.physicians ?? []
              : [...physicians, ...(action.payload.physicians ?? [])],
        };
      })
      .addCase(onFetchPhysicians.rejected, (state) => {
        state.userState.isLoading = false;
        state.userState.paginationLoading = false;
      });
    builder
      .addCase(onFetchPatients.pending, (state, action) => {
        const { offset, search } = action.meta.arg || {};

        state.userState.isLoading = !search && offset === 0;
        state.userState.patientsPaginationLoading = offset > 0;
      })
      .addCase(onFetchPatients.fulfilled, (state, action) => {
        const { offset } = action.meta.arg || {};
        const patients = [...state.userState.patientsList];
        state.userState = {
          ...state.userState,
          ...action.payload,
          patientsList:
            offset === 0
              ? action.payload.patientsList ?? []
              : [...patients, ...(action.payload.patientsList ?? [])],
        };
      })
      .addCase(onFetchPatients.rejected, (state) => {
        state.userState.isLoading = false;
        state.userState.paginationLoading = false;
      });
    builder
      .addCase(onAddUser.pending, (state) => {
        state.userState.isAddUserLoading = true;
        state.userState.isUserCreated = false;
      })
      .addCase(onAddUser.fulfilled, (state, action) => {
        if (action.payload === true) {
          state.userState.isAddUserLoading = false;
          state.userState.isUserCreated = true;
        } else {
          state = {
            ...state,
            ...(action.payload as unknown as AddUserStateModel),
          };

          return state;
        }
      })
      .addCase(onAddUser.rejected, (state, action) => {
        state.userState.isAddUserLoading = false;
        state.userState.isUserCreated = false;

        const errorType = (action.payload as { errorType: string }).errorType;
        switch (errorType) {
          case 'PHONE_NUMBER_ALREADY_USED':
            state.contactNumber.errorMessage = 'Contact number already in use';
            break;
          case 'EMAIL_ALREADY_USED':
            state.email.errorMessage = 'Email already in use';
            break;
          default:
            break;
        }
      });
  },
});

export const {
  onHandleChange,
  onClearAllFields,
  onUpdateIsSubstitute,
  onUpdateIsAdmin,
} = addUser.actions;

export default addUser.reducer;
