import { UserProfileDetailsStateModel } from '@/lib/models/userProfileDetailsStateModel';
import { createSlice } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  client,
  providerClient,
  treatmentClient,
} from '@/lib/api/apolloConfig';
import {
  generateQrMutation,
  getAllReadingsQuery,
  getArchivePatientInfoQuery,
  getPatientInfoQuery,
  getProviderInfoQuery,
  getReadingsQuery,
  updatePatientStatusMutation,
} from '@/lib/api/graphqlQueries/userProfileDetailsGql';
import { getPatientInfoParser } from '@/lib/redux/userProfileDetailsSlice/getPatientInfoParser';
import {
  getAllReadingsParser,
  getReadingsParser,
} from '@/lib/redux/userProfileDetailsSlice/getReadingsParser';
import { getArchivePatientInfoParser } from '@/lib/redux/userProfileDetailsSlice/getArchivePatientInfoParser';
import { getProviderInfoParser } from '@/lib/redux/userProfileDetailsSlice/getProviderInfoParser';
import { store } from '@/lib/redux/store';
import { setToastConfig } from '@/lib/redux/globalSlice/globalSlice';
import { fetchS3Image } from '@/utils/helpers';
import { PatientStatus, ToastType } from '@/utils/enums';

export const onFetchPatientInfo = createAsyncThunk(
  'userProfileDetails/fetchPatientInfo',
  async (patientId: string) => {
    try {
      const res = await client.query({
        query: getPatientInfoQuery,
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

export const onFetchReadings = createAsyncThunk(
  'userProfileDetails/fetchReadings',
  async (treatmentKey: number) => {
    try {
      const res = await treatmentClient.query({
        query: getReadingsQuery,
        variables: {
          treatment_key: treatmentKey,
        },
      });

      if (res.data) {
        try {
          const getReadings = getReadingsParser(res.data?.getReadings);

          return {
            analyticsReadings: getReadings,
          };
        } catch (e) {
          return {
            analyticsReadings: null,
          };
        }
      } else {
        return {
          analyticsReadings: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onGenerateQr = createAsyncThunk(
  'userProfileDetails/generateQr',
  async (patientId: string) => {
    try {
      const res = await client.mutate({
        mutation: generateQrMutation,
        variables: {
          patient_id: patientId,
        },
      });

      if (res.data) {
        const qrCodeUrl = res.data?.generateQr?.qr_key;

        let qrUrl = '';
        try {
          if (qrCodeUrl != null) {
            qrUrl = await fetchS3Image(qrCodeUrl, 'default');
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

        return {
          qrCodeUrl: qrUrl,
          patientId: patientId,
        };
      } else {
        return {
          qrCodeUrl: '',
          patientId: patientId,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchArchivePatientInfo = createAsyncThunk(
  'userProfileDetails/fetchArchivePatientInfo',
  async (patientId: string) => {
    try {
      const res = await client.query({
        query: getArchivePatientInfoQuery,
        variables: {
          patient_id: patientId,
        },
      });

      if (res.data) {
        let archivePatientDetails = getArchivePatientInfoParser(
          res.data?.getPatientInfo,
        );

        return {
          archivePatientDetails: archivePatientDetails,
        };
      } else {
        return {
          archivePatientDetails: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchProviderInfo = createAsyncThunk(
  'userProfileDetails/fetchProviderInfo',
  async (providerId: string) => {
    try {
      const res = await providerClient.query({
        query: getProviderInfoQuery,
        variables: {
          provider_id: providerId,
        },
      });

      if (res.data) {
        let providerDetails = getProviderInfoParser(res.data?.getProvider);

        return {
          providerDetails: providerDetails,
        };
      } else {
        return {
          providerDetails: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onUpdatePatientStatus = createAsyncThunk(
  'userProfileDetails/updatePatientStatus',
  async ({
    patientId,
    status,
  }: {
    patientId: string;
    status: PatientStatus;
  }) => {
    try {
      const res = await client.mutate({
        mutation: updatePatientStatusMutation,
        variables: {
          patient_key: patientId,
          status,
        },
      });

      if (res.data) {
        store.dispatch(
          setToastConfig({
            message: JSON.parse(res?.data?.updatePatientStatus?.info)?.message,
            show: true,
            toastType: ToastType.success,
          }),
        );
      }

      return {};
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchAllReadings = createAsyncThunk(
  'userProfileDetails/fetchAllReadings',
  async (treatmentKey: number) => {
    try {
      const res = await treatmentClient.query({
        query: getAllReadingsQuery,
        variables: {
          treatment_key: treatmentKey,
        },
      });

      if (res.data) {
        try {
          const getAllReadings = getAllReadingsParser(res.data?.getAllReadings);

          return {
            allAnalyticsReadings: getAllReadings,
          };
        } catch (e) {
          return {
            allAnalyticsReadings: null,
          };
        }
      } else {
        return {
          allAnalyticsReadings: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

const initialState: UserProfileDetailsStateModel = {
  analyticsReadings: null,
  patientDetails: null,
  archivePatientDetails: null,
  providerDetails: null,
  isLoading: false,
  readingLoading: false,
  qrLoading: false,
  updateStatusLoading: false,
  isStatusUpdated: false,
  allAnalyticsReadings: null,
};

const userProfileDetails = createSlice({
  name: 'userProfileDetails',
  initialState,
  reducers: {
    onClearUserProfileDetailsState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(onFetchPatientInfo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(onFetchPatientInfo.fulfilled, (state, action) => {
        state = {
          ...state,
          patientDetails: action.payload.patientDetails,
        };

        return state;
      })
      .addCase(onFetchPatientInfo.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(onFetchReadings.fulfilled, (state, action) => {
        state = {
          ...state,
          analyticsReadings: action.payload.analyticsReadings,
          isLoading: false,
        };

        return state;
      })
      .addCase(onFetchReadings.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(onGenerateQr.pending, (state) => {
        state.qrLoading = true;
      })
      .addCase(onGenerateQr.fulfilled, (state, action) => {
        state = {
          ...state,
          patientDetails: {
            ...state.patientDetails,
            qrUrl: action.payload.qrCodeUrl,
          },
          qrLoading: false,
        };

        return state;
      })
      .addCase(onGenerateQr.rejected, (state) => {
        state.qrLoading = false;
      })
      .addCase(onFetchArchivePatientInfo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(onFetchArchivePatientInfo.fulfilled, (state, action) => {
        state = {
          ...state,
          archivePatientDetails: action.payload.archivePatientDetails,
          isLoading: false,
        };

        return state;
      })
      .addCase(onFetchArchivePatientInfo.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(onFetchProviderInfo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(onFetchProviderInfo.fulfilled, (state, action) => {
        state = {
          ...state,
          providerDetails: action.payload.providerDetails,
          isLoading: false,
        };

        return state;
      })
      .addCase(onFetchProviderInfo.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(onUpdatePatientStatus.pending, (state) => {
        state.updateStatusLoading = true;
        state.isStatusUpdated = false;
      })
      .addCase(onUpdatePatientStatus.fulfilled, (state) => {
        state = {
          ...state,
          updateStatusLoading: false,
          isStatusUpdated: true,
        };

        return state;
      })
      .addCase(onUpdatePatientStatus.rejected, (state) => {
        state.updateStatusLoading = false;
        state.isStatusUpdated = false;
      })
      .addCase(onFetchAllReadings.pending, (state) => {
        state.readingLoading = true;
      })
      .addCase(onFetchAllReadings.fulfilled, (state, action) => {
        state = {
          ...state,
          allAnalyticsReadings: action.payload.allAnalyticsReadings,
          isLoading: false,
          readingLoading: false,
        };

        return state;
      })
      .addCase(onFetchAllReadings.rejected, (state) => {
        state.isLoading = false;
        state.readingLoading = false;
      });
  },
});

export const { onClearUserProfileDetailsState } = userProfileDetails.actions;

export default userProfileDetails.reducer;
