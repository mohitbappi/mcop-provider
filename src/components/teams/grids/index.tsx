import { GridsModel } from '@/lib/models/gridView';
import { ProfileState, ProviderRoleTypes } from '@/utils/enums';
import {
  getActivePhysiciansGrid,
  getActivePocGrid,
  getActivePatientGrid,
} from '@/components/teams/grids/active';
import {
  getPendingPhysiciansGrid,
  getPendingPocGrid,
  getPendingPatientGrid,
} from '@/components/teams/grids/pending';
import { getArchivePatientGrid } from './archived/patient';

export const getGrids: (t: any, dispatch: any, router: any) => GridsModel = (t, dispatch, router) => {
  return {
    [ProfileState.active]: {
      [ProviderRoleTypes.physician]: getActivePhysiciansGrid(t),
      [ProviderRoleTypes.poc]: getActivePocGrid(t),
      [ProviderRoleTypes.patient]: getActivePatientGrid(t, dispatch, router),
    },
    [ProfileState.pending]: {
      [ProviderRoleTypes.physician]: getPendingPhysiciansGrid(t),
      [ProviderRoleTypes.poc]: getPendingPocGrid(t),
      [ProviderRoleTypes.patient]: getPendingPatientGrid(t),
    },
    [ProfileState.archived]: {
      [ProviderRoleTypes.physician]: {},
      [ProviderRoleTypes.poc]: {},
      [ProviderRoleTypes.patient]: getArchivePatientGrid(t, dispatch, router),
    },
  };
};
