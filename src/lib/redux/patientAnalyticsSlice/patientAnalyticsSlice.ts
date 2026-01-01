import { PatientAnalyticsStateModel } from '@/lib/models/patientAnalyticsStateModel';
import {
  onFetchArchivePatientInfo,
  onFetchPatientInfo,
  onFetchReadings,
} from '@/lib/redux/userProfileDetailsSlice/userProfileDetailsSlice';
import { createSlice } from '@reduxjs/toolkit';
import { GraphRecordType, HealthParameterType } from '@/utils/enums';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { treatmentClient } from '@/lib/api/apolloConfig';
import {
  getFollowUpReadingsQuery,
  getPainSummaryQuery,
  getPatientAnalyticsQuery,
  refreshPatientAnalyticsQuery,
} from '@/lib/api/graphqlQueries/patientAnalyticsGql';
import { getPainSummaryParser } from '@/lib/redux/patientAnalyticsSlice/getPainSummaryParser';
import {
  getPatientAnalyticsParser,
  getPromptReadingsParser,
} from '@/lib/redux/patientAnalyticsSlice/patientAnalyticsParser';

export const onFetchPainSummary = createAsyncThunk(
  'patientAnalytics/fetchPainSummary',
  async ({
    treatmentKey,
    recordDate,
  }: {
    treatmentKey: number;
    recordDate: string;
  }) => {
    try {
      const res = await treatmentClient.query({
        query: getPainSummaryQuery,
        variables: {
          treatment_key: treatmentKey,
          record_date: recordDate,
        },
      });

      if (res.data) {
        try {
          const painSummary = getPainSummaryParser(res.data?.getPainSummary);
          return { painSummary };
        } catch (e) {
          return {
            painSummary: null,
          };
        }
      } else {
        return {
          painSummary: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchFollowUpReadings = createAsyncThunk(
  'patientAnalytics/fetchFollowUpReadings',
  async ({
    treatmentKey,
    recordDate,
  }: {
    treatmentKey: number;
    recordDate: string;
  }) => {
    try {
      const res = await treatmentClient.query({
        query: getFollowUpReadingsQuery,
        variables: {
          treatment_key: treatmentKey,
          record_date: recordDate,
        },
      });

      if (res.data) {
        try {
          const promptReadings = getPromptReadingsParser(
            res.data?.getFollowUpReadings,
          );

          return { promptReadings };
        } catch (e) {
          return {
            promptReadings: null,
          };
        }
      } else {
        return {
          promptReadings: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchPatientAnalyticsGraph = createAsyncThunk(
  'patientAnalytics/fetchPatientAnalyticsGraph',
  async ({
    treatmentKey,
    recordType,
  }: {
    treatmentKey: number;
    recordType: GraphRecordType;
  }) => {
    try {
      const res = await treatmentClient.query({
        query: getPatientAnalyticsQuery,
        variables: {
          treatment_key: treatmentKey,
          record_type: recordType,
        },
      });

      if (res.data) {
        try {
          const patientAnalytics = getPatientAnalyticsParser(
            res.data?.getPatientAnalytics,
          );
          return { patientAnalytics };
        } catch (e) {
          return {
            patientAnalytics: null,
          };
        }
      } else {
        return {
          patientAnalytics: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onRefreshPatientAnalyticsGraph = createAsyncThunk(
  'patientAnalytics/refreshPatientAnalyticsGraph',
  async (treatmentKey: number) => {
    try {
      const res = await treatmentClient.query({
        query: refreshPatientAnalyticsQuery,
        variables: {
          treatment_key: treatmentKey,
        },
      });

      if (res.data) {
        try {
          const response = res.data?.refreshPatientAnalytics;

          return { response };
        } catch (e) {
          return {
            response: null,
          };
        }
      } else {
        return {
          response: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

const initialState: PatientAnalyticsStateModel = {
  analyticsReadings: null,
  patientDetails: null,
  isLoading: false,
  painSummary: null,
  selectedPatientId: null,
  selectedTreatmentKey: null,
  patientAnalytics: null,
  currHealthParameter: HealthParameterType.recovery,
  recordType: GraphRecordType.daily,
  promptReadings: null,
  summaryLoading: false,
  isRefreshing: false,
  refreshSuccess: true,
  graphLoading: false
};

const patientAnalytics = createSlice({
  name: 'patientAnalytics',
  initialState,
  reducers: {
    onClearPatientAnalyticsState: () => initialState,
    setCurrentHealthParameter(state, action) {
      state.currHealthParameter = action.payload.currHealthParameter;
    },
    setRecordType(state, action) {
      state.recordType = action.payload.recordType;
    },
  },
  extraReducers: (builder) => {
    builder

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
      .addCase(onFetchReadings.pending, (state) => {
        state.isLoading = true;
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

      .addCase(onFetchArchivePatientInfo.fulfilled, (state, action) => {
        state = {
          ...state,
          patientDetails: action.payload.archivePatientDetails,
        };

        return state;
      })
      .addCase(onFetchArchivePatientInfo.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(onFetchPainSummary.pending, (state) => {
        state.summaryLoading = true;
      })
      .addCase(onFetchPainSummary.fulfilled, (state, action) => {
        state = {
          ...state,
          painSummary: action.payload.painSummary,
          summaryLoading: false,
        };

        return state;
      })
      .addCase(onFetchPainSummary.rejected, (state) => {
        state.summaryLoading = false;
      })
      .addCase(onFetchPatientAnalyticsGraph.pending, (state) => {
        state.graphLoading = true;
      })
      .addCase(onFetchPatientAnalyticsGraph.fulfilled, (state, action) => {
        state = {
          ...state,
          patientAnalytics: action.payload.patientAnalytics,
          graphLoading: false
        };

        return state;
      })
      .addCase(onFetchPatientAnalyticsGraph.rejected, (state) => {
        state.graphLoading = false;
      })
      .addCase(onFetchFollowUpReadings.fulfilled, (state, action) => {
        state = {
          ...state,
          promptReadings: action.payload.promptReadings,
          summaryLoading: false,
        };

        return state;
      })
      .addCase(onFetchFollowUpReadings.rejected, (state) => {
        state.summaryLoading = false;
      })

      .addCase(onRefreshPatientAnalyticsGraph.pending, (state) => {
        state = {
          ...state,
          refreshSuccess: false,
          isRefreshing: true,
        };

        return state;
      })
      .addCase(onRefreshPatientAnalyticsGraph.fulfilled, (state, action) => {
        state = {
          ...state,
          refreshSuccess: action.payload.response.success,
          isRefreshing: false,
        };

        return state;
      })
      .addCase(onRefreshPatientAnalyticsGraph.rejected, (state) => {
        state.isRefreshing = false;
      });
  },
});

export const {
  onClearPatientAnalyticsState,
  setCurrentHealthParameter,
  setRecordType,
} = patientAnalytics.actions;

export default patientAnalytics.reducer;
