import { treatmentClient } from '@/lib/api/apolloConfig';
import {
  SortType,
  SurgeryScheduleState,
  ToastType,
  TreatmentStatus,
} from '@/utils/enums';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  getSurgerySchedulesListing,
  updateTreatmentMutation,
} from '@/lib/api/graphqlQueries/surgerySchedulesGql';
import { DataTableSort } from '@/lib/models/dataTable';
import { SurgerySchedulesStateModel } from '@/lib/models/surgerySchedulesStateModel';
import { setToastConfig } from '../globalSlice/globalSlice';
import { store } from '../store';
import { capitalizeFirstLetterOfEachWord } from '@/utils/helpers';
import dayjs from 'dayjs';

export const fetchSurgerySchedulesListing = createAsyncThunk(
  'surgerySchedules/fetchSurgerySchedulesListing',
  async ({
    limit = 10,
    offset,
    search,
    status,
    surgeryDate,
    orderBy,
    sortType,
  }: {
    limit: number;
    offset: number;
    surgeryDate: dayjs.Dayjs | null;
    search?: string;
    status?: SurgeryScheduleState;
    orderBy?: string;
    sortType?: SortType;
  }) => {
    try {
      const res = await treatmentClient.query({
        query: getSurgerySchedulesListing,
        variables: {
          offset,
          limit,
          filters: {
            search,
            surgery_date: surgeryDate
              ? parseInt((dayjs(surgeryDate).startOf('day').valueOf() / 1000).toString())
              : null,
            status,
            order_by: orderBy,
            sort_type: sortType,
          },
        },
      });

      if (res.data) {
        const { data, totalCount } = res.data?.getSurgerySchedules || {};

        return {
          patients: data,
          totalCount,
        };
      } else {
        return {
          patients: [],
          totalCount: 0,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const currentPendingSurgerySchedule = createAsyncThunk(
  'surgerySchedules/currentPendingSurgerySchedule',
  async ({
    limit = 10,
    offset,
    status,
    surgeryDate,
  }: {
    limit: number;
    offset: number;
    surgeryDate: dayjs.Dayjs | null;
    status?: SurgeryScheduleState;
  }) => {
    try {
      const res = await treatmentClient.query({
        query: getSurgerySchedulesListing,
        variables: {
          offset,
          limit,
          filters: {
            surgery_date: surgeryDate
              ? parseInt((dayjs(surgeryDate).startOf('day').valueOf() / 1000).toString())
              : null,
            status
          },
        },
      });

      if (res.data) {
        const { data, totalCount } = res.data?.getSurgerySchedules || {};

        return {
          surgerySchedules: data,
          surgerySchedulesCount: totalCount,
        };
      } else {
        return {
          surgerySchedules: [],
          surgerySchedulesCount: 0,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const getUpdateTreatmentMessage = (
  status: TreatmentStatus,
  patientName: string,
  pendingType?: string,
) => {
  const name = capitalizeFirstLetterOfEachWord(patientName);
  switch (status) {
    case TreatmentStatus.cancelled:
      return `Surgery cancellation for ${name} successful`;
    case TreatmentStatus.approved:
      return `Surgery date (overdue) confirmed for ${name}`;
    case TreatmentStatus.pending:
      if (pendingType === 'schedule')
        return `Surgery schedule for ${name} successful. Pending approval`;
      else if (pendingType === 'reschedule')
        return `Surgery rescheduled for ${name} successful`;
      return '';
    default:
      return '';
  }
};

export const onUpdateTreatment = createAsyncThunk(
  'surgerySchedules/updateTreatment',
  async ({
    treatmentKey,
    status,
    surgeryDate,
    patientName,
    pendingType = '',
  }: {
    treatmentKey: number;
    status: TreatmentStatus;
    surgeryDate?: number;
    patientName: string;
    pendingType?: string;
  }) => {
    try {
      const res = await treatmentClient.mutate({
        mutation: updateTreatmentMutation,
        variables: {
          treatment_key: treatmentKey,
          input: { treatment_status: status, surgery_date: surgeryDate },
        },
      });

      if (res.data) {
        store.dispatch(
          setToastConfig({
            message: getUpdateTreatmentMessage(
              status,
              patientName,
              pendingType,
            ),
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

const initialState: SurgerySchedulesStateModel = {
  isLoading: false,
  totalCount: 0,
  searchVal: '',
  patients: [],
  sortObj: { sortType: undefined, headerId: '' },
  surgeryDate: 0,
  updateLoading: false,
  isStatusUpdated: false,
  surgerySchedulesCount: 0,
  surgerySchedules: []
};

const surgerySchedulesSlice = createSlice({
  name: 'surgerySchedules',
  initialState,
  reducers: {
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
    onResetState: () => initialState,
  },
  extraReducers(builder) {
    builder
      .addCase(fetchSurgerySchedulesListing.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchSurgerySchedulesListing.fulfilled, (state, action) => {
        const { patients, totalCount } = action.payload || {};

        state = {
          ...state,
          isLoading: false,
          totalCount,
          patients,
        };

        return state;
      })
      .addCase(fetchSurgerySchedulesListing.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(currentPendingSurgerySchedule.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(currentPendingSurgerySchedule.fulfilled, (state, action) => {
        const { surgerySchedules, surgerySchedulesCount } = action.payload || {};

        state = {
          ...state,
          isLoading: false,
          surgerySchedules,
          surgerySchedulesCount,
        };

        return state;
      })
      .addCase(currentPendingSurgerySchedule.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(onUpdateTreatment.pending, (state) => {
        state.updateLoading = true;
        state.isStatusUpdated = false;
      })
      .addCase(onUpdateTreatment.fulfilled, (state) => {
        state.updateLoading = false;
        state.isStatusUpdated = true;
      })
      .addCase(onUpdateTreatment.rejected, (state) => {
        state.updateLoading = false;
        state.isStatusUpdated = false;
      });
  },
});

export const { onHandleSearch, onSetSortType, onResetState } =
  surgerySchedulesSlice.actions;

export default surgerySchedulesSlice.reducer;
