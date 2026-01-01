import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TeamsManagementStateModel } from '@/lib/models/teamsManagementReduxModels';
import { ProfileState, ProviderRoleTypes, ViewType } from '@/utils/enums';
import { columns } from '@/components/teams/columns';
import { DataTableSort } from '@/lib/models/dataTable';
import { getGrids } from '@/components/teams/grids';
import { client, providerClient } from '@/lib/api/apolloConfig';
import {
  getPatientsCountQuery,
  getPatientsQuery,
  getProvidersCountQuery,
  getProvidersQuery,
} from '@/lib/api/graphqlQueries/teamsGql';
import {
  getPatientsParser,
  getProvidersParser,
} from '@/lib/redux/teamsManagementSlice/parsers';
import { OnGetProvidersArgs } from '@/lib/models/providersModel';
import { OnGetPatientsArgs } from '@/lib/models/patientsModel';
import {
  patchSortType,
  patientsOrderbyMapping,
  providersOrderbyMapping,
} from '@/utils/teamsManagementUtils';

export const onGetProviders = createAsyncThunk(
  'teamsManagement/getProviders',
  async ({
    variables: {
      offset,
      limit,
      provider_type,
      active_status,
      dob,
      orderBy = '',
      sortType,
      gender,
      speciality,
      search = '',
    },
    fetchPolicy,
  }: OnGetProvidersArgs) => {
    const mappedOrderBy = providersOrderbyMapping?.[orderBy] ?? '';
    const sortTypePatch = patchSortType(orderBy, sortType);

    try {
      const res = await providerClient.query({
        query: getProvidersQuery,
        fetchPolicy: fetchPolicy ?? 'cache-first',
        variables: {
          offset,
          limit,
          active_status,
          provider_type,
          order_by: mappedOrderBy,
          sort_type: sortTypePatch,
          search,
          dob,
          gender,
          speciality,
        },
      });
      if (res.data) {
        const { data, limit, offset, totalCount } = getProvidersParser(
          res.data.getProviders,
        );

        const patchedProviderType =
          provider_type?.[0] === ProviderRoleTypes.substitute ||
          provider_type?.[0] === ProviderRoleTypes.physician
            ? ProviderRoleTypes.physician
            : ProviderRoleTypes.poc;

        return {
          data,
          limit,
          offset,
          totalCount,
          providerType: patchedProviderType,
          profileStatus: active_status,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onGetPatients = createAsyncThunk(
  'teamsManagement/getPatients',
  async ({
    variables: {
      offset,
      limit,
      orderBy = '',
      sortType,
      search = '',
      active_status,
      surgeryType,
      gender,
      surgeryDate,
      dob,
      pod,
      painStatus,
      condition,
      providers,
    },
    fetchPolicy,
  }: OnGetPatientsArgs) => {
    const mappedOrderBy = patientsOrderbyMapping?.[orderBy] ?? '';
    const sortTypePatch = patchSortType(orderBy, sortType);

    try {
      const res = await client.query({
        query: getPatientsQuery,
        variables: {
          offset,
          limit,
          active_status,
          order_by: mappedOrderBy,
          sort_type: sortTypePatch,
          search,
          surgery_type: surgeryType,
          gender,
          surgery_date: surgeryDate,
          dob,
          pod,
          pain_status: painStatus,
          condition,
          providers,
        },
        fetchPolicy: fetchPolicy ?? 'cache-first',
      });

      if (res.data) {
        const { data, limit, offset, totalCount } = getPatientsParser(
          res.data.getPatients,
        );
        return { data, limit, offset, totalCount };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onGetProvidersCount = createAsyncThunk(
  'teamsManagement/getProvidersCount',
  async ({
    active_status,
    extraVariables,
    isArchivedView = false,
  }: {
    active_status: ProfileState;
    extraVariables: any;
    isArchivedView?: boolean;
  }) => {
    try {
      let physicianCount = 0;
      let pocCount = 0;
      let patientCount = 0;
      if (!isArchivedView) {
        const getPhysicianRes = await providerClient.query({
          query: getProvidersCountQuery,
          variables: {
            active_status,
            provider_type: [
              ProviderRoleTypes.physician,
              ProviderRoleTypes.substitute,
            ],
            ...extraVariables[active_status][ProviderRoleTypes.physician],
          },
        });

        const getPOCRes = await providerClient.query({
          query: getProvidersCountQuery,
          variables: {
            active_status,
            provider_type: ProviderRoleTypes.poc,
            ...extraVariables[active_status][ProviderRoleTypes.poc],
          },
        });

        if (getPhysicianRes.data) {
          const { totalCount: physicianTotalCount } = getProvidersParser(
            getPhysicianRes.data.getProviders,
          );
          physicianCount = physicianTotalCount;
        }

        if (getPOCRes.data) {
          const { totalCount: pocTotalCount } = getProvidersParser(
            getPOCRes.data.getProviders,
          );
          pocCount = pocTotalCount;
        }
      }

      const getPatientsRes = await client.query({
        query: getPatientsCountQuery,
        variables: {
          active_status,
          ...extraVariables[active_status][ProviderRoleTypes.patient],
        },
      });
      if (getPatientsRes.data) {
        const { totalCount: patientTotalCount } = getPatientsParser(
          getPatientsRes.data.getPatients,
        );
        patientCount = patientTotalCount;
      }

      return {
        pocCount,
        physicianCount,
        patientCount,
      };
    } catch (error) {
      throw error;
    }
  },
);

const initialState: TeamsManagementStateModel = {
  sortObj: { sortType: undefined, headerId: '' },
  currentTab: ProviderRoleTypes.physician,
  profileState: ProfileState.active,
  column: [],
  grid: {},
  view: ViewType.table,
  pocCount: 0,
  physicianCount: 0,
  searchValue: '',
  searchText: '',
  patientCount: 0,
  tableData: {
    [ProfileState.active]: {
      [ProviderRoleTypes.physician]: { data: [], totalCount: 0 },
      [ProviderRoleTypes.patient]: { data: [], totalCount: 0 },
      [ProviderRoleTypes.poc]: { data: [], totalCount: 0 },
    },
    [ProfileState.pending]: {
      [ProviderRoleTypes.physician]: { data: [], totalCount: 0 },
      [ProviderRoleTypes.patient]: { data: [], totalCount: 0 },
      [ProviderRoleTypes.poc]: { data: [], totalCount: 0 },
    },
    [ProfileState.archived]: {
      [ProviderRoleTypes.physician]: { data: [], totalCount: 0 },
      [ProviderRoleTypes.patient]: { data: [], totalCount: 0 },
      [ProviderRoleTypes.poc]: { data: [], totalCount: 0 },
    },
  },
  isLoading: false,
  isCountLoading: false,
  error: '',
};

const teamsManagementSlice = createSlice({
  name: 'teamsManagement',
  initialState,
  reducers: {
    setSortType(state, action) {
      const sortObj = action.payload?.sortObj as DataTableSort;

      if (
        !!state.sortObj?.sortType &&
        state.sortObj?.sortType === sortObj.sortType &&
        state.sortObj.headerId === sortObj.headerId
      ) {
        state.sortObj = initialState.sortObj;
      } else {
        state.sortObj = sortObj;
      }
    },
    setCurrentTab(state, action) {
      const translation = action.payload.translation;
      const dispatch = action.payload.dispatch;
      const router = action.payload.router;
      const selectedTab =
        (action.payload?.selectedTab as
          | ProviderRoleTypes.physician
          | ProviderRoleTypes.patient
          | ProviderRoleTypes.poc) ?? ProviderRoleTypes.physician;
      state.currentTab = selectedTab;
      state.sortObj = initialState.sortObj;
      state.searchValue = initialState.searchValue;
      state.searchText = initialState.searchText;
      state.column = columns[state.profileState][selectedTab](
        translation,
        dispatch,
        router,
      );
      state.grid = getGrids(translation, dispatch, router)[state.profileState][
        selectedTab
      ];
    },
    setProfileState(state, action) {
      const translation = action.payload.translation;
      const dispatch = action.payload.dispatch;
      const router = action.payload.router;
      const selectedProfileState = action.payload.selectedProfileState;

      state.profileState = selectedProfileState;
      state.sortObj = initialState.sortObj;
      state.searchValue = initialState.searchValue;
      state.searchText = initialState.searchText;
      state.column = columns[state.profileState][state.currentTab](
        translation,
        dispatch,
        router,
      );
      state.grid = getGrids(translation, dispatch, router)[state.profileState][
        state.currentTab
      ];
    },
    onSearch: (state, action) => {
      state.searchValue = action.payload?.searchValue;
    },
    setSearch: (state, action) => {
      state.searchText = action.payload?.searchText;
    },
    setView: (state, action) => {
      const view = action.payload.view;
      state.view = view;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(onGetProviders.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(onGetProviders.fulfilled, (state, action) => {
        const data = action.payload?.data ?? [];
        const totalCount = action.payload?.totalCount ?? 0;
        const providerType = action.payload?.providerType as
          | ProviderRoleTypes.patient
          | ProviderRoleTypes.physician
          | ProviderRoleTypes.poc;

        const profileStatus = action.payload?.profileStatus as
          | ProfileState.active
          | ProfileState.pending;

        state.tableData[profileStatus][providerType] = {
          data: data,
          totalCount: totalCount,
        };

        state.isLoading = false;
        if (
          providerType &&
          (providerType === ProviderRoleTypes.physician ||
            providerType === (ProviderRoleTypes.substitute as string))
        ) {
          state.physicianCount = action.payload?.totalCount ?? 0;
        } else if (providerType && providerType === ProviderRoleTypes.poc) {
          state.pocCount = action.payload?.totalCount ?? 0;
        }
      })
      .addCase(onGetProviders.rejected, (state, action) => {
        state.error = action?.error?.message ?? '';
        state.tableData = initialState.tableData;
        state.isLoading = false;
      })
      .addCase(onGetPatients.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(onGetPatients.fulfilled, (state, action) => {
        const data = action.payload?.data ?? [];
        const totalCount = action.payload?.totalCount ?? 0;

        state.tableData[state.profileState].PATIENT = {
          data: data,
          totalCount: totalCount,
        };

        state.patientCount = action.payload?.totalCount ?? 0;
        state.isLoading = false;
      })
      .addCase(onGetPatients.rejected, (state, action) => {
        state.error = action?.error?.message ?? '';
        state.tableData = initialState.tableData;
        state.isLoading = false;
      })
      .addCase(onGetProvidersCount.pending, (state) => {
        state.isCountLoading = true;
      })
      .addCase(onGetProvidersCount.fulfilled, (state, action) => {
        state.patientCount =
          action.payload?.patientCount ?? initialState.patientCount;
        state.physicianCount =
          action.payload?.physicianCount ?? initialState.physicianCount;
        state.pocCount = action.payload?.pocCount ?? initialState.pocCount;
        state.isCountLoading = false;
      })
      .addCase(onGetProvidersCount.rejected, (state, action) => {
        state.error = action?.error?.message ?? '';
        state.isCountLoading = false;
        state.tableData = initialState.tableData;
      });
  },
});

export const {
  setCurrentTab,
  setProfileState,
  setSortType,
  onSearch,
  setSearch,
  setView,
} = teamsManagementSlice.actions;
export default teamsManagementSlice.reducer;
