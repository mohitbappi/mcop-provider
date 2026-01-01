import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  AnalyticsFilter,
  AnalyticsStateModel,
  ValueType,
} from '@/lib/models/analyticsStateModel';
import { PayloadAction } from '@reduxjs/toolkit/react';
import {
  AgeType,
  GraphRecordType,
  PatientStatusType,
  ReportingStatsType,
  SortType,
} from '@/utils/enums';
import { DUMMY_CLINIC_ID } from '@/utils/constants';
import { DataTableSort } from '@/lib/models/dataTable';
import { treatmentClient } from '@/lib/api/apolloConfig';
import {
  getPhysicianAnalyticsQuery,
  getPhysicianStatsQuery,
} from '@/lib/api/graphqlQueries/analyticsGql';
import { getPhysiciansWithStatsParser } from './getPhysiciansWithStatsParser';
import { getPhysicianAnalyticsParser } from './getPhysicianAnalyticsParser';
import { removeOptionsById } from '@/utils/analyticsUtils';
import { Option } from '@/lib/models/customDropdown';

export const onFetchPhysicianStats = createAsyncThunk(
  'communication/fetchPhysicianStats',
  async ({
    offset,
    search,
    patientStatus,
    age,
    gender,
    duration,
    surgeryType,
    surgeryLocation,
    orderBy,
    sortType,
    isDropdown,
  }: {
    offset: number;
    search?: string;
    patientStatus?: PatientStatusType;
    age?: AgeType[];
    gender?: string[];
    duration?: Date[];
    surgeryType?: string[];
    surgeryLocation?: string[];
    orderBy?: string;
    sortType?: SortType;
    isDropdown?: boolean;
  }) => {
    try {
      const res = await treatmentClient.query({
        query: getPhysicianStatsQuery,
        variables: {
          offset,
          limit: 10,
          filters: {
            search,
            age,
            gender,
            surgery_type: surgeryType,
            surgery_location: surgeryLocation,
            surgery_date: duration?.length
              ? [
                  parseInt(
                    (
                      (new Date(duration?.[0])?.valueOf() ?? 0) / 1000
                    ).toString(),
                  ),
                  parseInt(
                    (
                      (new Date(duration?.[1])?.valueOf() ?? 0) / 1000
                    ).toString(),
                  ),
                ]
              : [],
            patient_status: patientStatus,
            order_by: orderBy,
            sort_type: sortType,
          },
        },
      });

      if (res.data) {
        const { data, totalCount } = getPhysiciansWithStatsParser(
          res.data?.getPhysicianStats,
        );

        return {
          physicians: data,
          totalCount,
        };
      } else {
        return {
          physicians: [],
          totalCount: 0,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchPhysicianAnalytics = createAsyncThunk(
  'communication/fetchPhysicianAnalytics',
  async ({
    patientStatus,
    age,
    gender,
    duration,
    surgeryType,
    surgeryLocation,
    providers,
    reportingStats,
    recordType,
    showClinic,
  }: {
    patientStatus?: PatientStatusType;
    age?: AgeType[];
    gender?: string[];
    duration?: Date[];
    surgeryType?: string[];
    surgeryLocation?: string[];
    providers?: string[];
    reportingStats?: ReportingStatsType[];
    recordType?: GraphRecordType;
    showClinic?: boolean;
  }) => {
    try {
      const res = await treatmentClient.query({
        query: getPhysicianAnalyticsQuery,
        variables: {
          filters: {
            age,
            gender,
            surgery_type: surgeryType,
            surgery_location: surgeryLocation,
            surgery_date: duration?.length
              ? [
                  parseInt(
                    (
                      (new Date(duration?.[0])?.valueOf() ?? 0) / 1000
                    ).toString(),
                  ),
                  parseInt(
                    (
                      (new Date(duration?.[1])?.valueOf() ?? 0) / 1000
                    ).toString(),
                  ),
                ]
              : [],
            patient_status: patientStatus,
            providers,
            reporting_stats: reportingStats,
            record_type: recordType?.toUpperCase(),
            show_clinic: showClinic,
          },
        },
      });

      if (res.data) {
        const data = getPhysicianAnalyticsParser(
          JSON.parse(res.data?.getPhysicianAnalytics),
        );

        return {
          graphData: data,
        };
      } else {
        return {
          graphData: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

const initialFilterState = {
  duration: [],
  patientStatus: [{ id: PatientStatusType.recovering, label: 'Recovering' }],
  gender: [],
  age: [],
  surgeryType: [],
  surgeryLocation: [],
  dailyPatientStats: [],
};

const initialState: AnalyticsStateModel = {
  isLoading: false,
  totalCount: 0,
  searchVal: '',
  physicians: [],
  filter: initialFilterState,
  appliedFilters: initialFilterState,
  selectedPhysicians: [],
  graphLoading: false,
  graphData: null,
  sortObj: { sortType: undefined, headerId: '' },
  recordType: GraphRecordType.daily,
  showClinic: false,
  newSelectedPhysicians: [],
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    onHandleFilterChange: (
      prevState,
      action: PayloadAction<{
        key: string;
        value: ValueType;
      }>,
    ) => {
      const { key, value } = action.payload || {};
      const state = { ...prevState };

      return {
        ...state,
        filter: {
          ...state.filter,
          [key]: value,
        },
      };
    },
    onApplyFilter: (prevState, action: PayloadAction<AnalyticsFilter>) => {
      localStorage.setItem(
        DUMMY_CLINIC_ID.toString(),
        JSON.stringify(action.payload),
      );

      return {
        ...prevState,
        appliedFilters: action.payload,
        filter: action.payload,
      };
    },
    onResetFilter: (prevState) => {
      localStorage.setItem(
        DUMMY_CLINIC_ID.toString(),
        JSON.stringify({ ...initialFilterState, patientStatus: [] }),
      );

      return {
        ...prevState,
        filter: { ...initialFilterState, patientStatus: [] },
        appliedFilters: { ...initialFilterState, patientStatus: [] },
      };
    },
    onSelectPhysicians: (
      prevState,
      action: PayloadAction<{ data: Option[]; isAdd: boolean; all: boolean }>,
    ) => {
      const { data, isAdd, all } = action.payload || {};
      if (all) {
        if (isAdd) {
          return {
            ...prevState,
            selectedPhysicians: data,
          };
        } else {
          const updatedData = removeOptionsById(
            prevState.selectedPhysicians,
            data,
          );

          return {
            ...prevState,
            selectedPhysicians: updatedData,
          };
        }
      } else {
        if (isAdd) {
          return {
            ...prevState,
            selectedPhysicians: [...prevState.selectedPhysicians, ...data],
          };
        }

        const physicians = [...prevState.selectedPhysicians];
        let updatedPhysicians = physicians;
        if (physicians.length > 1) {
          const ind = physicians.findIndex((e) => e.id === data?.[0].id);

          if (ind !== -1) {
            physicians.splice(ind, 1);
            updatedPhysicians = physicians;
          }
        } else {
          updatedPhysicians = [];
        }

        return {
          ...prevState,
          selectedPhysicians: updatedPhysicians,
        };
      }
    },
    onHandleSearch: (prevState, action: PayloadAction<string>) => {
      return { ...prevState, searchVal: action.payload };
    },
    onSetSortType: (
      state,
      action: PayloadAction<{ sortObj: DataTableSort }>,
    ) => {
      const sortObj = action.payload?.sortObj;

      if (!sortObj.sortType) {
        state.sortObj = initialState.sortObj;
      } else {
        state.sortObj = sortObj;
      }
    },
    onSetRecordType: (state, action: PayloadAction<GraphRecordType>) => {
      return { ...state, recordType: action.payload };
    },
    onSetShowClinic: (state, action: PayloadAction<boolean>) => {
      return { ...state, showClinic: action.payload };
    },
    onSetNewPhysicians: (state, action: PayloadAction<Option[]>) => {
      return {
        ...state,
        newSelectedPhysicians: action.payload,
      };
    },
    onResetState: () => initialState,
  },
  extraReducers(builder) {
    builder
      .addCase(onFetchPhysicianStats.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(onFetchPhysicianStats.fulfilled, (state, action) => {
        const { isDropdown, offset } = action.meta.arg || {};
        const { physicians, totalCount } = action.payload || {};

        state = {
          ...state,
          isLoading: false,
          totalCount,
          physicians:
            isDropdown && offset > 0
              ? [...state.physicians, ...physicians]
              : physicians,
        };

        return state;
      })
      .addCase(onFetchPhysicianStats.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(onFetchPhysicianAnalytics.pending, (state) => {
        state.graphLoading = true;
      })
      .addCase(onFetchPhysicianAnalytics.fulfilled, (state, action) => {
        state = {
          ...state,
          graphLoading: false,
          graphData: action.payload.graphData,
        };

        return state;
      })
      .addCase(onFetchPhysicianAnalytics.rejected, (state) => {
        state.graphLoading = false;
      });
  },
});

export const {
  onHandleFilterChange,
  onApplyFilter,
  onResetFilter,
  onSelectPhysicians,
  onHandleSearch,
  onSetSortType,
  onSetRecordType,
  onSetShowClinic,
  onSetNewPhysicians,
  onResetState,
} = analyticsSlice.actions;

export default analyticsSlice.reducer;
