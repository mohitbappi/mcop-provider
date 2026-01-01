import { initialFilterState } from '@/components/filter/filterConfig';
import { ValuesType } from '@/lib/models/dropdown';
import { FilterStateProvidersModel } from '@/lib/models/filter';
import { ProfileState, ProviderRoleTypes } from '@/utils/enums';
import { countAppliedFilters, initialState } from '@/utils/filterUtils';
import { createSlice } from '@reduxjs/toolkit';
import { onFetchPhysicians } from '../addUserSlice/addUserSlice';

const filtersReducer = createSlice({
  name: 'teamFilters',
  initialState,
  reducers: {
    initialiseTrackedState: (state, action) => {
      const storedState = action.payload.storedState;
      const profileState = action.payload.profileState as ProfileState;
      const currentTab = action.payload.currentTab as ProviderRoleTypes;

      state.trackedState = storedState;
      state.countTrack[profileState][currentTab] = countAppliedFilters(
        storedState,
        initialFilterState[profileState]?.[currentTab] || {},
      );
    },
    onRerender: (state, action) => {
      state.rerender = action.payload;
    },
    onApplyFilter: (state, action) => {
      const profileState = action.payload.profileState as ProfileState;
      const currentTab = action.payload.currentTab as ProviderRoleTypes;

      const stateKeys = Object.keys(state.trackedState) as Array<
        keyof typeof state.trackedState
      >;

      if (state.markedForClear) {
        state.filterState = initialState.filterState;
      } else {
        stateKeys.forEach((key) => {
          if (key === 'ageGroup') {
            state.filterState[profileState][currentTab][key] = state
              .trackedState[key] as [];
          } else if (key === 'pod') {
            state.filterState[profileState][currentTab][key] = state
              .trackedState[key] as [];
          } else if (key === 'surgeryDate') {
            state.filterState[profileState][currentTab][key] =
              state.trackedState[key];
          } else if (key === 'columnVisibility') {
            state.filterState[profileState][currentTab][key] = {
              ...state.filterState[profileState][currentTab][key],
              ...state.trackedState[key],
            };
          } else if (Array.isArray(state.trackedState?.[key])) {
            state.filterState[profileState][currentTab][key] =
              state.trackedState[key];
          }
        });
      }
      state.trackedState = initialState.trackedState;
      state.countTrack[profileState][currentTab] = countAppliedFilters(
        state.filterState[profileState][currentTab],
        initialFilterState[profileState]?.[currentTab] || {},
      );
    },
    clearTrackedState: (state, action) => {
      state.trackedState = initialState.trackedState;
      state.markedForClear = false;
      const profileState = action.payload.profileState as ProfileState;
      const currentTab = action.payload.currentTab as ProviderRoleTypes;
      state.countTrack[profileState][currentTab] = countAppliedFilters(
        state.filterState[profileState][currentTab],
        initialFilterState[profileState]?.[currentTab] || {},
      );
    },
    onHandleSelectChange: (state, action) => {
      const fieldName = action.payload.fieldName as string;
      const value = action.payload.value as ValuesType;
      const profileState = action.payload.profileState as ProfileState;
      const currentTab = action.payload.currentTab as ProviderRoleTypes;

      state.trackedState = {
        ...state.trackedState,
        [fieldName]: value,
      } as FilterStateProvidersModel;

      state.countTrack[profileState][currentTab] = countAppliedFilters(
        state.filterState[profileState][currentTab],
        initialFilterState[profileState]?.[currentTab] || {},
      );
    },
    onHandleClearFilters: (state, action) => {
      const profileState = action.payload.profileState as ProfileState;
      const currentTab = action.payload.currentTab as ProviderRoleTypes;

      state.trackedState = initialFilterState[profileState]?.[currentTab];
      state.markedForClear = true;
      state.rerender = false;
      state.countTrack[profileState][currentTab] = 0;
    },
    onHandleCheckboxChange: (state, action) => {
      const event = action.payload.event as React.ChangeEvent<HTMLInputElement>;
      const key = action.payload.key as string;
      const profileState = action.payload.profileState as ProfileState;
      const currentTab = action.payload.currentTab as ProviderRoleTypes;

      const { name, checked } = event.target;

      const currentValues = (state.trackedState?.[key] as []) ?? [];

      const updatedCheckboxes = checked
        ? [...currentValues, name]
        : currentValues.filter((item: string) => item !== name);

      state.trackedState = {
        ...state.trackedState,
        [key]: updatedCheckboxes,
      };

      state.countTrack[profileState][currentTab] = countAppliedFilters(
        state.filterState[profileState][currentTab],
        initialFilterState[profileState]?.[currentTab] || {},
      );
    },

    onHandleColumnSelect: (state, action) => {
      const event = action.payload.event as React.ChangeEvent<HTMLInputElement>;
      const profileState = action.payload.profileState as ProfileState;
      const currentTab = action.payload.currentTab as ProviderRoleTypes;

      const { name: id, checked } = event.target;

      const newColumnVisibility = {
        ...state.trackedState?.columnVisibility,
        [id]: checked,
      };

      state.trackedState.columnVisibility = newColumnVisibility;
      state.countTrack[profileState][currentTab] = countAppliedFilters(
        state.filterState[profileState][currentTab],
        initialFilterState[profileState]?.[currentTab] || {},
      );
    },
    onHandleSliderChange: (state, action) => {
      const key = action.payload.key;
      const newValue = action.payload.newValue;
      const profileState = action.payload.profileState as ProfileState;
      const currentTab = action.payload.currentTab as ProviderRoleTypes;

      state.trackedState = {
        ...state.trackedState,
        [key]: newValue,
      };
      state.countTrack[profileState][currentTab] = countAppliedFilters(
        state.filterState[profileState][currentTab],
        initialFilterState[profileState]?.[currentTab] || {},
      );
    },
    onHandleDatePickerChange: (state, action) => {
      const { key, date } = action.payload;
      const profileState = action.payload.profileState as ProfileState;
      const currentTab = action.payload.currentTab as ProviderRoleTypes;

      state.trackedState = {
        ...state.trackedState,
        [key]: date,
      };

      state.countTrack[profileState][currentTab] = countAppliedFilters(
        state.filterState[profileState][currentTab],
        initialFilterState[profileState]?.[currentTab] ?? {},
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(onFetchPhysicians.pending, (state, action) => {
        const { offset, search } = action.meta.arg || {};

        state.selectFieldState.isLoading = !search && offset <= 0;
        state.selectFieldState.paginationLoading = !search && offset > 0;
      })
      .addCase(onFetchPhysicians.fulfilled, (state, action) => {
        const { offset } = action.meta.arg || {};
        const physicians = [...state.selectFieldState.physicians];

        state.selectFieldState = {
          ...state.selectFieldState,
          ...action.payload,
          physicians: (offset === 0
            ? action.payload.physicians ?? []
            : [...physicians, ...(action.payload.physicians ?? [])]) as [],
        };
      })
      .addCase(onFetchPhysicians.rejected, (state) => {
        state.selectFieldState.isLoading = false;
        state.selectFieldState.paginationLoading = false;
      });
  },
});

export const {
  onHandleSelectChange,
  onHandleClearFilters,
  onHandleCheckboxChange,
  onHandleColumnSelect,
  onHandleSliderChange,
  onHandleDatePickerChange,
  onApplyFilter,
  clearTrackedState,
  onRerender,
  initialiseTrackedState,
} = filtersReducer.actions;

export default filtersReducer.reducer;
