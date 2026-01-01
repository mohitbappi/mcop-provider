import { EditUserStateModel } from '@/lib/models/editUserStateModel';
import { FormFields, ProviderRoleTypes, ToastType } from '@/utils/enums';
import {
  fetchS3Image,
  getDateFormattedFromString,
  getFirstLettersOfEachWord,
  removeCountryCode,
} from '@/utils/helpers';
import { createSlice } from '@reduxjs/toolkit';
import { PayloadAction } from '@reduxjs/toolkit/react';
import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getPatientsQuery,
  getPhysiciansQuery,
} from '@/lib/api/graphqlQueries/addUserGql';
import { adminClient, client, providerClient } from '@/lib/api/apolloConfig';
import { getPhysiciansParser } from '@/lib/redux/addUserSlice/getPhysiciansParser';
import { getPatientsParser } from '@/lib/redux/addUserSlice/getPatientsParser';
import { getPatientInfoParser } from '@/lib/redux/userProfileDetailsSlice/getPatientInfoParser';
import { getPatientInfoQuery } from '@/lib/api/graphqlQueries/userProfileDetailsGql';
import { store } from '@/lib/redux/store';
import { setToastConfig } from '@/lib/redux/globalSlice/globalSlice';
import { FetchResult } from '@apollo/client';
import { getRequestPayload, onUpdateState } from '@/utils/editUserUtils';
import {
  deletePatientData,
  editPatientMutation,
} from '@/lib/api/graphqlQueries/editUserGql';

export const onFetchProviders = createAsyncThunk(
  'editUser/fetchPocs',
  async ({
    offset,
    limit,
    search,
    providerType = ProviderRoleTypes.physician,
  }: {
    offset: number;
    limit: number;
    search?: string;
    providerType?: ProviderRoleTypes.physician | ProviderRoleTypes.poc;
  }) => {
    try {
      const res = await providerClient.query({
        query: getPhysiciansQuery,
        variables: {
          offset,
          limit,
          active_status: 'ACTIVE',
          provider_type:
            providerType === ProviderRoleTypes.poc
              ? [ProviderRoleTypes.poc]
              : [ProviderRoleTypes.physician, ProviderRoleTypes.admin],
          search,
          order_by: 'name',
        },
      });

      if (res.data) {
        const { data, offset, totalCount } = await getPhysiciansParser(
          res.data.getProviders,
        );
        const providers = data.map((ele) => ({
          label: `${ele.firstName} ${ele.lastName}`,
          id: ele.providerId,
          icon: ele.profileImage,
        }));

        if (providerType === ProviderRoleTypes.poc) {
          return {
            offset,
            isProviderLoading: false,
            paginationLoading: false,
            pocs: providers,
            pocsTotalCount: totalCount,
            providerType,
            searchVal: search ?? '',
          };
        }

        return {
          offset,
          isProviderLoading: false,
          paginationLoading: false,
          physicians: providers,
          physiciansTotalCount: totalCount,
          providerType,
          searchVal: search ?? '',
        };
      } else {
        return {
          isProviderLoading: false,
          paginationLoading: false,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchPatients = createAsyncThunk(
  'editUser/fetchPatients',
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
          isProviderLoading: false,
          patientsPaginationLoading: false,
          patientsList: patients,
          patientsTotalCount: totalCount,
          patientsSearchVal: search ?? '',
        };
      } else {
        return {
          isProviderLoading: false,
          patientsPaginationLoading: false,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchPatientInfo = createAsyncThunk(
  'editUser/fetchPatientInfo',
  async (patientId: string) => {
    try {
      const res = await client.query({
        query: getPatientInfoQuery,
        fetchPolicy: 'network-only',
        variables: {
          patient_id: patientId,
        },
      });

      if (res.data) {
        let patientDetails = getPatientInfoParser(res.data?.getPatientInfo);

        let qrUrl = '';
        try {
          if (patientDetails.qrUrl != null) {
            qrUrl = await fetchS3Image(patientDetails.qrUrl, 'default');
          }
        } catch (e: any) {
          store.dispatch(
            setToastConfig({
              message: e?.message,
              show: true,
              toastType: ToastType.error,
            }),
          );
        }

        patientDetails = { ...patientDetails, qrUrl: qrUrl };

        return {
          patientDetails: patientDetails,
        };
      } else {
        return {
          patientDetails: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onEditProfile = createAsyncThunk(
  'editUser/updatePatientProfile',
  async (
    {
      userRole,
      userId,
      prevState,
    }: {
      userRole: ProviderRoleTypes;
      userId: string;
      prevState: EditUserStateModel;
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
          res = await adminClient
            .mutate({
              mutation: editPatientMutation,
              fetchPolicy: 'network-only',
              variables: {
                patient_id: userId,
                patient_attributes: payload,
                is_archived: prevState.editUserState.moveToArchive,
              },
            })
            .then((r) => {
              store.dispatch(onFetchPatientInfo(userId));
              // TODO: check the improvement of achieve check.
              // if (prevState?.editUserState?.moveToArchive) {
              //   store.dispatch(onArchivedSuccess(true));
              // } else {
              store.dispatch(
                setToastConfig({
                  message: 'Profile updated successfully',
                  toastType: ToastType.success,
                  show: true,
                }),
              );
              // }

              return r;
            });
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

export const onDeletePatientData = createAsyncThunk(
  'editUser/deletePatientData',
  async ({
    patientId,
    toastMessage,
  }: {
    patientId: string;
    toastMessage: string;
  }) => {
    try {
      await adminClient.mutate({
        mutation: deletePatientData,
        fetchPolicy: 'network-only',
        variables: {
          patient_id: patientId,
        },
      });
      store.dispatch(
        setToastConfig({
          message: toastMessage,
          show: true,
          toastType: ToastType.error,
        }),
      );
    } catch (error) {
      throw error;
    }
  },
);

const updateState = (
  prevState: EditUserStateModel,
  key: FormFields,
  value: string,
  id?: string,
  errorMessage = '',
): EditUserStateModel => {
  const fieldName = FormFields[key] as keyof EditUserStateModel;
  const updatedField = {
    ...prevState[fieldName],
    value: value,
    errorMessage,
    ...(!!id && { id: id }),
  };

  return {
    ...prevState,
    [fieldName]: updatedField,
  };
};

const initialState: EditUserStateModel = {
  patientDetails: null,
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
    id: '',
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
  assignedPoc: {
    value: '',
    errorMessage: '',
    key: FormFields.assignedPoc,
    id: '',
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
  editUserState: {
    isLoading: false,
    offset: 0,
    limit: 10,
    physicians: [],
    pocs: [],
    physiciansTotalCount: 0,
    pocsTotalCount: 0,
    paginationLoading: false,
    isUserCreated: false,
    isEditUserLoading: false,
    isProviderLoading: false,
    searchVal: '',
    patientsOffset: 0,
    patientsTotalCount: 0,
    patientsLimit: 0,
    patientsList: [],
    patientsPaginationLoading: false,
    patientsSearchVal: '',
    isSubstitute: false,
    isAdmin: false,
    isFormSubmitting: false,
    isArchived: false,
    isActive: false,
    moveToArchive: false,
    patientProfileImageUrl: '',
    physicianProfileImageUrl: '',
    pocProfileImageUrl: '',
    localImageUrl: '',
    archivedSuccess: false,
  },
};

const editUser = createSlice({
  name: 'editUser',
  initialState,
  reducers: {
    onHandleChange: (
      prevState,
      action: PayloadAction<{
        key: FormFields;
        value: string;
        id?: string;
        errorMessage?: string;
      }>,
    ) => {
      const { key, value, id, errorMessage } = action.payload;
      const updatedState = updateState(prevState, key, value, id, errorMessage);

      return updatedState;
    },
    onClearAllFields: () => initialState,
    onMoveToArchive: (state, action) => {
      state.editUserState.moveToArchive = action.payload;
    },
    onSetLocalImageUrl: (state, action) => {
      const localImageUrl = action.payload;
      state.editUserState.localImageUrl = localImageUrl;
    },
    onSetProfileImage: (state, action) => {
      const profileImage = action.payload.profileImage;
      const providerType = action.payload.providerType as
        | ProviderRoleTypes.patient
        | ProviderRoleTypes.physician
        | ProviderRoleTypes.poc;

      switch (providerType) {
        case ProviderRoleTypes.patient:
          state.editUserState.patientProfileImageUrl = profileImage;
          break;

        default:
          break;
      }
    },
    onArchivedSuccess: (state, action) => {
      state.editUserState.archivedSuccess = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(onFetchProviders.pending, (state, action) => {
        const { offset, search } = action.meta.arg || {};

        state.editUserState.isProviderLoading = !search && offset === 0;
        state.editUserState.paginationLoading = offset > 0;
      })
      .addCase(onFetchProviders.fulfilled, (state, action) => {
        const providerType = action.payload?.providerType;

        const { offset } = action.meta.arg || {};
        if (providerType == ProviderRoleTypes.poc) {
          const pocs = [...state.editUserState.pocs];
          state.editUserState = {
            ...state.editUserState,
            ...action.payload,
            pocs:
              offset === 0
                ? action.payload.pocs ?? []
                : [...pocs, ...(action.payload.pocs ?? [])],
          };
        } else {
          const physicians = [...state.editUserState.physicians];
          state.editUserState = {
            ...state.editUserState,
            ...action.payload,
            physicians:
              offset === 0
                ? action.payload.physicians ?? []
                : [...physicians, ...(action.payload.physicians ?? [])],
          };
        }
      })
      .addCase(onFetchProviders.rejected, (state) => {
        state.editUserState.isProviderLoading = false;
        state.editUserState.paginationLoading = false;
      });
    builder
      .addCase(onFetchPatients.pending, (state, action) => {
        const { offset, search } = action.meta.arg || {};

        state.editUserState.isLoading = !search && offset === 0;
        state.editUserState.patientsPaginationLoading = offset > 0;
      })
      .addCase(onFetchPatients.fulfilled, (state, action) => {
        const { offset } = action.meta.arg || {};
        const patients = [...state.editUserState.patientsList];
        state.editUserState = {
          ...state.editUserState,
          ...action.payload,
          patientsList:
            offset === 0
              ? action.payload.patientsList ?? []
              : [...patients, ...(action.payload.patientsList ?? [])],
        };
      })
      .addCase(onFetchPatients.rejected, (state) => {
        state.editUserState.isLoading = false;
        state.editUserState.paginationLoading = false;
      });
    builder
      .addCase(onFetchPatientInfo.pending, (state) => {
        state.editUserState.isLoading = true;
      })
      .addCase(onFetchPatientInfo.fulfilled, (state, action) => {
        const patientDetails = action.payload?.patientDetails;
        const dob = patientDetails?.birthDate ?? '';
        const gender = patientDetails?.gender ?? '';
        const email = patientDetails?.email ?? '';
        const contactNumber = removeCountryCode(
          patientDetails?.phoneNumber ?? '',
        );
        const surgeryType = getFirstLettersOfEachWord(
          patientDetails?.surgeryType ?? '',
        );
        const surgeon = patientDetails?.physicianName ?? '';
        const surgeonId = patientDetails?.physicianId ?? '';
        const surgeryDate = getDateFormattedFromString(
          patientDetails?.treatmentStartDate ?? 0,
          'YYYY-MM-DD',
        );

        const assignedPoc = patientDetails?.pocName ?? '';
        const assignedPocId = patientDetails?.pocId ?? '';

        const emergencyContactName = patientDetails?.emergencyContactName ?? '';
        const emergencyContactNumber = removeCountryCode(
          patientDetails?.emergencyContactPhone ?? '',
        );
        const surgeryLocation = patientDetails?.surgeryLocation ?? '';
        const profileImageUrl = patientDetails?.profileImage ?? '';
        const physicianProfileImageUrl =
          patientDetails?.physicianProfileImage ?? '';
        const pocProfileImageUrl = patientDetails?.pocProfileImage ?? '';
        const isArchived = patientDetails?.isArchived?.toString() ?? '';
        const isActive = patientDetails?.isActive;
        const fullName: string | undefined = patientDetails?.patientName;

        if (fullName) {
          const [firstName, lastName] = fullName.split(' ');
          state.firstName = { ...state.firstName, value: firstName };
          state.lastName = { ...state.lastName, value: lastName };
        }

        state.dob = { ...state.dob, value: dob };
        state.gender = { ...state.gender, value: gender };
        state.editUserState.isLoading = false;
        state.surgeryType = { ...state.surgeryType, value: surgeryType };
        state.email = { ...state.email, value: email };
        state.contactNumber = { ...state.contactNumber, value: contactNumber };
        state.emergencyContactName = {
          ...state.emergencyContactName,
          value: emergencyContactName,
        };
        state.emergencyContactNumber = {
          ...state.emergencyContactNumber,
          value: emergencyContactNumber,
        };
        state.surgeryLocation = {
          ...state.surgeryLocation,
          value: surgeryLocation,
        };
        state.surgeon = { ...state.surgeon, value: surgeon, id: surgeonId };
        state.surgeryDate = { ...state.surgeryDate, value: surgeryDate };
        state.assignedPoc = {
          ...state.assignedPoc,
          value: assignedPoc,
          id: assignedPocId,
        };
        state.editUserState.patientProfileImageUrl = profileImageUrl;
        state.editUserState.physicianProfileImageUrl = physicianProfileImageUrl;
        state.editUserState.pocProfileImageUrl = pocProfileImageUrl;
        state.editUserState.isArchived = !!isArchived;
        state.editUserState.isActive = !!isActive;
        state.editUserState.localImageUrl = '';
        state.editUserState.moveToArchive = false;
        state.patientDetails = patientDetails;
      })
      .addCase(onFetchPatientInfo.rejected, (state) => {
        state.editUserState.isLoading = false;
      });
    builder
      .addCase(onEditProfile.pending, (state) => {
        state.editUserState.isEditUserLoading = true;
      })
      .addCase(onEditProfile.fulfilled, (state, action) => {
        const updateState = action.payload;
        if (!!updateState) {
          state.firstName = { ...state.firstName, ...updateState?.firstName };
          state.lastName = { ...state.lastName, ...updateState?.lastName };
          state.dob = { ...state.lastName, ...updateState?.dob };
          state.email = { ...state.email, ...updateState?.email };
          state.contactNumber = {
            ...state.email,
            ...updateState?.contactNumber,
          };
          state.emergencyContactName = {
            ...state.emergencyContactName,
            ...updateState?.emergencyContactName,
          };
          state.emergencyContactNumber = {
            ...state.emergencyContactName,
            ...updateState?.emergencyContactNumber,
          };
          state.surgeryDate = {
            ...state.surgeryDate,
            ...updateState?.surgeryDate,
          };
          state.surgeryLocation = {
            ...state.surgeryLocation,
            ...updateState?.surgeryLocation,
          };
          state.assignedPoc = {
            ...state.assignedPoc,
            ...updateState?.assignedPoc,
          };
          state.surgeon = {
            ...state.surgeon,
            ...updateState?.surgeon,
          };
        }
        state.editUserState.isEditUserLoading = false;
      })
      .addCase(onEditProfile.rejected, (state, action) => {
        state.editUserState.isEditUserLoading = false;
        if (action.payload) {
          // If we have a payload, it means we used rejectWithValue
          const errorType = (action.payload as { errorType: string }).errorType;
          switch (errorType) {
            case 'PROVIDER_CHAT_ACTIVE':
              state.surgeon.errorMessage =
                'Physician change wont be possible as patient chat is active with current Physician';
              break;
            case 'POC_CHAT_ACTIVE':
              state.assignedPoc.errorMessage =
                'POC change wont be possible as patient chat is active with current POC';
              break;
            case 'PHONE_NUMBER_ALREADY_USED':
              state.contactNumber.errorMessage =
                'Contact number already in use';
              break;
            case 'EMAIL_ALREADY_USED':
              state.email.errorMessage = 'Email already in use';
              break;
            default:
              break;
          }
        }
      });
    builder
      .addCase(onDeletePatientData.pending, (state) => {
        state.editUserState.isLoading = true;
      })
      .addCase(onDeletePatientData.fulfilled, (state) => {
        return initialState;
      })
      .addCase(onDeletePatientData.rejected, (state) => {
        state.editUserState.isLoading = false;
      });
  },
});

export const {
  onHandleChange,
  onClearAllFields,
  onMoveToArchive,
  onSetLocalImageUrl,
  onSetProfileImage,
  onArchivedSuccess,
} = editUser.actions;

export default editUser.reducer;
