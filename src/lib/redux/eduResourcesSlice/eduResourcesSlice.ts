import { educationClient } from '@/lib/api/apolloConfig';
import {} from '@/utils/addUserUtils';
import { EduResourceActions, EduResourceTypes, ToastType } from '@/utils/enums';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  AddResourceStateModel,
  EduResourceStateModel,
  FaqStateModel,
  GuidesStateModel,
} from '@/lib/models/eduResourceStateModel';
import {
  addResourceMutation,
  createTagsMutation,
  getAllTagsQuery,
  getContentDetailsQuery,
  getResourceListingQuery,
  getSearchTagsQuery,
  manageResourcesMutation,
  reorderContentMutation,
  updateResourceMutation,
} from '@/lib/api/graphqlQueries/eduResourcesGql';
import { setToastConfig } from '../globalSlice/globalSlice';
import { store } from '../store';

export interface GetResourcesVariablesModel {
  search?: string;
  currentTab: EduResourceTypes;
  tags?: string[];
  isArchived?: boolean;
}

export interface OnFetchResourceListingArgs {
  variables: GetResourcesVariablesModel;
}

const initialState: EduResourceStateModel = {
  currentTab: EduResourceTypes.preOp,
  selectedTags: [],
  addResourceInitialState: {
    author: '',
    title: '',
    description: '',
    url: '',
    type: 'STATIC',
    category: '',
    is_featured: true,
  },
  isLoading: false,
  tagsLoading: false,
  offset: 0,
  limit: 10,
  totalCount: 0,
  tags: [],
  searchTags: [],
  resourceListingData: [],
  searchVal: '',
  updateLoading: false,
  isArchivedDone: false,
  isUnarchivedDone: false,
  isDeleteDone: false,
  resourceFile: null,
  isAddLoading: false,
  isResourceCreated: false,
  resourceDetails: null,
};

export const fetchResourceListingData = createAsyncThunk(
  'eduResource/fetchResourceListingData',
  async ({
    variables: { search = '', tags = [], currentTab, isArchived = false },
  }: OnFetchResourceListingArgs) => {
    try {
      const res = await educationClient.query({
        query: getResourceListingQuery,
        variables: {
          search,
          categories: [currentTab],
          tags: tags,
          is_archived: isArchived,
        },
      });

      if (res.data) {
        try {
          const resourceListingData = res.data?.listProviderContents;
          return { resourceListingData };
        } catch (e) {
          return {
            resourceListingData: null,
          };
        }
      } else {
        return {
          resourceListingData: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const fetchResourceDetails = createAsyncThunk(
  'eduResource/fetchResourceDetails',
  async (contentId: number) => {
    try {
      const res = await educationClient.query({
        query: getContentDetailsQuery,
        variables: {
          content_id: contentId,
        },
      });

      if (res.data) {
        try {
          const resourceDetails = res.data?.getContent;
          return { resourceDetails };
        } catch (e) {
          return {
            resourceDetails: null,
          };
        }
      } else {
        return {
          resourceDetails: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onAddResource = createAsyncThunk(
  'eduResource/addResource',
  async ({
    payload,
    tags,
  }: {
    payload: AddResourceStateModel | GuidesStateModel | FaqStateModel;
    tags?: string[];
  }) => {
    try {
      const res = await educationClient.mutate({
        mutation: addResourceMutation,
        variables: { input: payload, tags },
      });

      if (res.data) {
        store.dispatch(
          setToastConfig({
            message: 'Resource created successfully',
            show: true,
            toastType: ToastType.success,
          }),
        );

        return true;
      } else if (res.errors?.length) {
        store.dispatch(
          setToastConfig({
            message: res.errors?.[0]?.message,
            show: true,
            toastType: ToastType.error,
          }),
        );
      }
    } catch (error) {
      store.dispatch(
        setToastConfig({
          message: error?.toString() ?? 'Something went wrong!',
          show: true,
          toastType: ToastType.error,
        }),
      );
      throw error;
    }
  },
);

export const onUpdateResource = createAsyncThunk(
  'eduResource/updateResource',
  async ({
    contentId,
    payload,
    tags,
  }: {
    contentId: number;
    payload: AddResourceStateModel | GuidesStateModel | FaqStateModel;
    tags?: string[];
  }) => {
    try {
      const res = await educationClient.mutate({
        mutation: updateResourceMutation,
        variables: { input: payload, tags, content_id: contentId },
      });

      if (res.data) {
        store.dispatch(
          setToastConfig({
            message: 'Resource updated successfully',
            show: true,
            toastType: ToastType.success,
          }),
        );

        return true;
      } else if (res.errors?.length) {
        store.dispatch(
          setToastConfig({
            message: res.errors?.[0]?.message,
            show: true,
            toastType: ToastType.error,
          }),
        );
      }
    } catch (error) {
      store.dispatch(
        setToastConfig({
          message: error?.toString() ?? 'Something went wrong!',
          show: true,
          toastType: ToastType.error,
        }),
      );
      throw error;
    }
  },
);

export const onCreateTag = createAsyncThunk(
  'eduResource/createTags',
  async (tag: string) => {
    try {
      const res = await educationClient.mutate({
        mutation: createTagsMutation,
        variables: { input: { tag_title: tag } },
      });

      if (res.data) {
        store.dispatch(
          setToastConfig({
            message: 'Tag created successfully',
            show: true,
            toastType: ToastType.success,
          }),
        );

        return true;
      } else if (res.errors?.length) {
        store.dispatch(
          setToastConfig({
            message: res.errors?.[0]?.message,
            show: true,
            toastType: ToastType.error,
          }),
        );
      }
    } catch (error) {
      store.dispatch(
        setToastConfig({
          message: error?.toString() ?? 'Something went wrong!',
          show: true,
          toastType: ToastType.error,
        }),
      );
      throw error;
    }
  },
);

export const onManageResources = createAsyncThunk(
  'eduResource/manageResources',
  async ({
    action,
    contentId,
  }: {
    action: EduResourceActions;
    contentId: number;
  }) => {
    try {
      const res = await educationClient.mutate({
        mutation: manageResourcesMutation,
        variables: { action, content_id: contentId },
      });

      if (res.data) {
        store.dispatch(
          setToastConfig({
            message: JSON.parse(res?.data?.manageEducationContent?.info)
              ?.message,
            show: true,
            toastType: ToastType.success,
          }),
        );

        return true;
      } else if (res.errors?.length) {
        store.dispatch(
          setToastConfig({
            message: res.errors?.[0]?.message,
            show: true,
            toastType: ToastType.error,
          }),
        );
      }
    } catch (error) {
      store.dispatch(
        setToastConfig({
          message: error?.toString() ?? 'Something went wrong!',
          show: true,
          toastType: ToastType.error,
        }),
      );
      throw error;
    }
  },
);

export const onReorderContent = createAsyncThunk(
  'eduResource/reorderContent',
  async ({
    fromContent,
    toContent,
  }: {
    fromContent: number;
    toContent: number;
  }) => {
    try {
      const res = await educationClient.mutate({
        mutation: reorderContentMutation,
        variables: { from_content: fromContent, to_content: toContent },
      });

      return true;
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchTags = createAsyncThunk(
  'eduResource/getTags',
  async ({ offset, limit }: { offset: number; limit: number }) => {
    try {
      const res = await educationClient.query({
        query: getAllTagsQuery,
        variables: {
          offset,
          limit,
        },
      });

      if (res.data) {
        try {
          const tags = res.data?.getTags;
          const finalTags = tags.map((item: any) => item.tag);
          return { tags: finalTags };
        } catch (e) {
          return {
            tags: null,
          };
        }
      } else {
        return {
          tags: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onSearchTags = createAsyncThunk(
  'eduResource/searchTags',
  async ({
    search = '',
    offset,
    limit,
  }: {
    search?: string;
    offset: number;
    limit: number;
  }) => {
    try {
      const res = await educationClient.query({
        query: getSearchTagsQuery,
        variables: {
          search,
          offset,
          limit,
        },
      });

      if (res.data) {
        try {
          const searchTags = res.data?.getTags;
          return { searchTags };
        } catch (e) {
          return {
            searchTags: null,
          };
        }
      } else {
        return {
          searchTags: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

const eduResources = createSlice({
  name: 'eduResources',
  initialState,
  reducers: {
    setCurrentTab(state, action) {
      return {
        ...state,
        selectedTags: [],
        currentTab: action.payload,
      };
    },
    setSelectedTags(state, action) {
      const tag = action.payload;
      const isTagPresent = state.selectedTags.includes(tag);

      return {
        ...state,
        selectedTags: isTagPresent
          ? state.selectedTags.filter((t) => t !== tag)
          : [...state.selectedTags, tag],
      };
    },
    setSearchVal(state, action) {
      return {
        ...state,
        searchVal: action.payload,
      };
    },
    onResetUpdateState(state) {
      return {
        ...state,
        isArchivedDone: false,
        isDeleteDone: false,
        isUnarchivedDone: false,
      };
    },
    onSetUploadFile(prevState, action: PayloadAction<string | null>) {
      return { ...prevState, resourceFile: action.payload };
    },
    onClearAllFields: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(onFetchTags.pending, (state, action) => {
        return {
          ...state,
          tagsLoading: true,
        };
      })
      .addCase(onFetchTags.fulfilled, (state, action) => {
        return {
          ...state,
          tagsLoading: false,
          tags: action.payload.tags,
        };
      })
      .addCase(onFetchTags.rejected, (state) => {
        return {
          ...state,
          tagsLoading: false,
        };
      });
    builder
      .addCase(onSearchTags.pending, (state, action) => {
        return {
          ...state,
          searchTags: [],
        };
      })
      .addCase(onSearchTags.fulfilled, (state, action) => {
        return {
          ...state,
          searchTags: action.payload.searchTags,
        };
      });
    builder
      .addCase(fetchResourceDetails.pending, (state) => {
        return {
          ...state,
          isLoading: true,
        };
      })
      .addCase(fetchResourceDetails.fulfilled, (state, action) => {
        return {
          ...state,
          isLoading: false,
          resourceDetails: action.payload.resourceDetails,
        };
      })
      .addCase(fetchResourceDetails.rejected, (state) => {
        return {
          ...state,
          isLoading: false,
        };
      });
    builder
      .addCase(fetchResourceListingData.fulfilled, (state, action) => {
        return {
          ...state,
          isLoading: false,
          resourceListingData: action.payload.resourceListingData ?? [],
        };
      })
      .addCase(fetchResourceListingData.rejected, (state) => {
        return {
          ...state,
          isLoading: false,
        };
      })
      .addCase(fetchResourceListingData.pending, (state) => {
        return {
          ...state,
          isLoading: true,
        };
      })
      .addCase(onManageResources.pending, (state) => {
        return {
          ...state,
          updateLoading: true,
        };
      })
      .addCase(onManageResources.fulfilled, (state, action) => {
        const { action: type } = action.meta.arg || {};

        return {
          ...state,
          updateLoading: false,
          isArchivedDone: type === EduResourceActions.archive,
          isUnarchivedDone: type === EduResourceActions.unarchive,
          isDeleteDone: type === EduResourceActions.delete,
        };
      })
      .addCase(onManageResources.rejected, (state) => {
        return {
          ...state,
          updateLoading: false,
        };
      })
      .addCase(onAddResource.pending, (state) => {
        state.isAddLoading = true;
        state.isResourceCreated = false;
      })
      .addCase(onAddResource.fulfilled, (state) => {
        state.isAddLoading = false;
        state.isResourceCreated = true;
      })
      .addCase(onAddResource.rejected, (state) => {
        state.isAddLoading = false;
        state.isResourceCreated = false;
      })
      .addCase(onUpdateResource.pending, (state) => {
        state.isAddLoading = true;
        state.isResourceCreated = false;
      })
      .addCase(onUpdateResource.fulfilled, (state) => {
        state.isAddLoading = false;
        state.isResourceCreated = true;
      })
      .addCase(onUpdateResource.rejected, (state) => {
        state.isAddLoading = false;
        state.isResourceCreated = false;
      });
  },
});

export const {
  setCurrentTab,
  setSelectedTags,
  onClearAllFields,
  setSearchVal,
  onResetUpdateState,
  onSetUploadFile,
} = eduResources.actions;

export default eduResources.reducer;
