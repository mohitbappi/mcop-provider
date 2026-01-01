import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RolesAndPermissionsStateModel } from '@/lib/models/rolesAndPermissionsReduxModels';
import { ProfileState, ProviderRoleTypes, ViewType } from '@/utils/enums';
import { columns } from '@/components/rolesAndPermissions/columns';
import { DataTableSort } from '@/lib/models/dataTable';
import { OnGetProvidersArgs } from '@/lib/models/providersModel';
import {
  patchSortType,
  providersOrderbyMapping,
} from '@/utils/rolesAndPermissionsUtils';
import { providerClient } from '@/lib/api/apolloConfig';
import {
  getProvidersCountQuery,
  getProvidersQuery,
} from '@/lib/api/graphqlQueries/teamsGql';
import { getProvidersParser } from './parsers';

export const onGetProviders = createAsyncThunk(
  'rolesAndPermissions/getProviders',
  async ({
    variables: {
      offset,
      limit,
      provider_type,
      sortType,
      orderBy = '',
      search = '',
      active_status = 'ALL',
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
        },
      });
      if (res.data) {
        const { data, limit, offset, totalCount } = getProvidersParser(
          res.data.getProviders,
        );
        const patchedProviderType =
          provider_type?.[0] === ProviderRoleTypes.admin
            ? ProviderRoleTypes.admin
            : provider_type?.[0] === ProviderRoleTypes.substitute ||
                provider_type?.[0] === ProviderRoleTypes.physician
              ? ProviderRoleTypes.physician
              : ProviderRoleTypes.poc;

        return {
          data,
          limit,
          offset,
          totalCount,
          providerType: patchedProviderType,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onGetProvidersCount = createAsyncThunk(
  'rolesAndPermissions/getProvidersCount',
  async ({ active_status }: { active_status: ProfileState }) => {
    try {
      let physicianCount = 0;
      let pocCount = 0;
      let adminCount = 0;

      const getPhysicianRes = await providerClient.query({
        query: getProvidersCountQuery,
        variables: {
          active_status,
          provider_type: [
            ProviderRoleTypes.physician,
            ProviderRoleTypes.substitute,
          ],
        },
      });

      const getPOCRes = await providerClient.query({
        query: getProvidersCountQuery,
        variables: {
          active_status,
          provider_type: ProviderRoleTypes.poc,
        },
      });

      const getAdminsRes = await providerClient.query({
        query: getProvidersCountQuery,
        variables: {
          active_status,
          provider_type: ProviderRoleTypes.admin,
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

      if (getAdminsRes.data) {
        const { totalCount: adminTotalCount } = getProvidersParser(
          getAdminsRes.data.getProviders,
        );
        adminCount = adminTotalCount;
      }

      return {
        pocCount,
        physicianCount,
        adminCount,
      };
    } catch (error) {
      throw error;
    }
  },
);

const initialState: RolesAndPermissionsStateModel = {
  sortObj: { sortType: undefined, headerId: '' },
  currentTab: ProviderRoleTypes.admin,
  column: [],
  pocCount: 0,
  adminCount: 0,
  physicianCount: 0,
  searchValue: '',
  searchText: '',
  tableData: {
    [ProviderRoleTypes.admin]: { data: [], totalCount: 0 },
    [ProviderRoleTypes.physician]: { data: [], totalCount: 0 },
    [ProviderRoleTypes.poc]: { data: [], totalCount: 0 },
  },
  isLoading: false,
  isCountLoading: false,
  error: '',
};

const rolesAndPermissionsSlice = createSlice({
  name: 'rolesAndPermissions',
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
          | ProviderRoleTypes.admin
          | ProviderRoleTypes.physician
          | ProviderRoleTypes.poc) ?? ProviderRoleTypes.admin;
      state.currentTab = selectedTab;
      state.sortObj = initialState.sortObj;
      state.searchValue = initialState.searchValue;
      state.searchText = initialState.searchText;
      state.column = columns[selectedTab](translation, dispatch, router);
    },
    onSearch: (state, action) => {
      state.searchValue = action.payload?.searchValue;
    },
    setSearch: (state, action) => {
      state.searchText = action.payload?.searchText;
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
          | ProviderRoleTypes.admin
          | ProviderRoleTypes.physician
          | ProviderRoleTypes.poc;

        state.tableData[providerType] = {
          data: data,
          totalCount: totalCount,
        };

        state.isLoading = false;
        if (providerType && providerType === ProviderRoleTypes.admin) {
          state.adminCount = action.payload?.totalCount ?? 0;
        } else if (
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
      .addCase(onGetProvidersCount.pending, (state) => {
        state.isCountLoading = true;
      })
      .addCase(onGetProvidersCount.fulfilled, (state, action) => {
        state.adminCount =
          action.payload?.adminCount ?? initialState.adminCount;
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

export const { setCurrentTab, setSortType, onSearch, setSearch } =
  rolesAndPermissionsSlice.actions;
export default rolesAndPermissionsSlice.reducer;
