import {
  initialFilterState,
  initialCountTrack,
} from '@/components/filter/filterConfig';
import {
  FilterSliceModel,
  FilterStateProvidersModel,
} from '@/lib/models/filter';

export const countAppliedFilters = (
  currentState: FilterStateProvidersModel,
  initialState: FilterStateProvidersModel,
): number => {
  let count = 0;

  const compareStates = (current: any, initial: any) => {
    for (const key in current) {
      if (Array.isArray(current[key])) {
        if (
          current[key].length > 0 &&
          JSON.stringify(current[key]) !== JSON.stringify(initial[key])
        ) {
          count++;
        }
      } else if (typeof current[key] === 'object') {
        if (key === 'surgeryDate' && current[key] && initial[key]) {
          compareStates(
            Object.values(current[key] ?? {}),
            Object.values(initial[key] ?? {}),
          );
        } else {
          compareStates(current[key], initial[key]);
        }
      }
    }
  };

  compareStates(currentState, initialState);
  return count;
};

export const initialState: FilterSliceModel = {
  filterState: initialFilterState,
  trackedState: {
    columnVisibility: {},
  },
  markedForClear: false,
  rerender: true,
  selectFieldState: {
    physicians: [],
    isLoading: false,
    totalCount: 0,
    paginationLoading: false,
    offset: 0,
    searchVal: '',
  },
  countTrack: initialCountTrack,
};
