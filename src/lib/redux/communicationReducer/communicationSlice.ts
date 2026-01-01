import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import {
  CommunicationStateModel,
  Message,
} from '@/lib/models/communicationStateModel';
import { ParsedData } from '@/lib/models/patientsForCommunicationResponseModel';
import {
  ChatRolesType,
  MsgType,
  ToastType,
  UpdateChatRequestType,
} from '@/utils/enums';
import {
  EndBodyData,
  PatientChatRequestData,
  ReportSummaryData,
} from '@/lib/models/aiChatHistoryResponse';
import dayjs from 'dayjs';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { store } from '@/lib/redux/store';
import { setToastConfig } from '@/lib/redux/globalSlice/globalSlice';
import { ChatRequestPayload } from '@/lib/models/aiChatHistoryResponse';
import { chatClient, providerClient } from '@/lib/api/apolloConfig';
import {
  addChatMessageMutation,
  getAIChatHistoryQuery,
  getPatientDetailsQuery,
  getPatientsForCommunicationQuery,
  getPOCsForPhysicianQuery,
  getProviderChatHistoryQuery,
  updateChatRequestMutation,
} from '@/lib/api/graphqlQueries/communicationGql';
import { getPatientsForCommunicationParser } from '@/lib/redux/communicationReducer/getPatientsForCommunicationParser';
import { getChatHistoryParser } from '@/lib/redux/communicationReducer/getChatHistoryParser';
import { getPOCsForPhysicianParser } from '@/lib/redux/communicationReducer/getPOCsForPhysicianParser';
import { v4 as uuidv4 } from 'uuid';

export const onFetchPatientsForCommunication = createAsyncThunk(
  'communication/fetchPatientsForCommunication',
  async ({
    offset,
    limit,
    status,
    search,
  }: {
    offset: number;
    limit: number;
    status: string;
    search?: string;
  }) => {
    try {
      const res = await providerClient.query({
        query: getPatientsForCommunicationQuery,
        variables: {
          offset,
          limit,
          chat_status: status,
          search,
        },
      });

      if (res.data) {
        const { data } = getPatientsForCommunicationParser(
          res.data?.getChatThreads,
        );

        return {
          isLoading: false,
          offset: offset,
          patients: data,
          limit: data.length,
          searchVal: search ?? '',
          paginationLoading: false,
        };
      } else {
        return {
          isLoading: false,
          paginationLoading: false,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchAIChatHistory = createAsyncThunk(
  'communication/fetchAIChatHistory',
  async (patientId: number) => {
    try {
      const res = await chatClient.query({
        query: getAIChatHistoryQuery,
        variables: {
          user_id: patientId,
          order_type: 'INORDER',
        },
        fetchPolicy: 'network-only',
      });

      if (res.data) {
        const chatHistory = getChatHistoryParser(res.data?.getAIChatHistory);

        return {
          chatHistory: chatHistory,
        };
      } else {
        return {
          chatHistory: [],
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchProviderChatHistory = createAsyncThunk(
  'communication/fetchProviderChatHistory',
  async ({
    patientId,
    chatType,
  }: {
    patientId: number;
    chatType: ChatRolesType;
  }) => {
    try {
      const res = await chatClient.query({
        query: getProviderChatHistoryQuery,
        variables: {
          user_id: patientId,
          order_type: 'INORDER',
          chat_type: chatType,
        },
        fetchPolicy: 'network-only',
      });

      if (res.data) {
        const chatHistory = getChatHistoryParser(res.data?.getChatHistory);

        return {
          chatHistory: chatHistory,
        };
      } else {
        return {
          chatHistory: [],
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchPOCsForPhysician = createAsyncThunk(
  'communication/fetchPOCsForPhysician',
  async ({
    physicianId,
    searchVal,
  }: {
    physicianId: string;
    searchVal: string;
  }) => {
    try {
      const res = await providerClient.query({
        query: getPOCsForPhysicianQuery,
        variables: {
          physician_id: physicianId,
          limit: 100,
          offset: 0,
          search: searchVal,
        },
        fetchPolicy: 'cache-first',
      });

      if (res.data) {
        const { data } = getPOCsForPhysicianParser(
          res.data?.getProviders?.data,
        );

        return {
          pocForPhysician: data,
        };
      } else {
        return {
          pocForPhysician: [],
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onUpdateChatRequest = createAsyncThunk(
  'communication/updateChatRequest',
  async ({
    status,
    providerId,
    userId,
    assignTo,
    assignToName,
    assignToImage,
    toastMessage = '',
  }: {
    status: string;
    userId: number;
    providerId?: string;
    assignTo?: string;
    assignToName?: string;
    assignToImage?: string;
    toastMessage?: string;
  }) => {
    try {
      const res = await chatClient.mutate({
        mutation: updateChatRequestMutation,
        variables: {
          provider_id: providerId,
          user_id: userId,
          assign_to: assignTo,
          status,
          mid: uuidv4(),
        },
      });
      if (status === UpdateChatRequestType.assign) {
        store.dispatch(
          setToastConfig({
            message: toastMessage,
            show: true,
            toastType: ToastType.success,
          }),
        );
      }

      if (res.errors?.length) {
        store.dispatch(
          setToastConfig({
            message: res.errors?.[0]?.message,
            show: true,
            toastType: ToastType.error,
          }),
        );
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onAddChatMessage = createAsyncThunk(
  'communication/addChatMessage',
  async ({
    chatType,
    chatRequestPayload,
  }: {
    chatType: ChatRolesType;
    chatRequestPayload: ChatRequestPayload;
  }) => {
    try {
      const {
        channel,
        isPatient,
        message,
        msgType,
        userImage,
        providerId,
        userId,
        userName,
        metaData,
        timestamp,
        mid,
      } = chatRequestPayload || {};
      const res = await chatClient.mutate({
        mutation: addChatMessageMutation,
        variables: {
          chat_type: chatType,
          chat_input: {
            user_id: userId,
            channel,
            msg_type: msgType,
            is_patient: isPatient,
            profile_image: userImage,
            user_name: userName,
            provider_id: providerId,
            message,
            meta_data: metaData,
            mid,
            created_at: timestamp,
          },
        },
      });

      if (res.errors?.length) {
        store.dispatch(
          setToastConfig({
            message: res.errors?.[0]?.message,
            show: true,
            toastType: ToastType.error,
          }),
        );
      }
    } catch (error) {
      throw error;
    }
  },
);

export const onFetchChatThreadDetails = createAsyncThunk(
  'communication/fetchPatientDetails',
  async (patientId: string) => {
    try {
      const res = await providerClient.query({
        query: getPatientDetailsQuery,
        variables: {
          patient_id: patientId,
        },
        fetchPolicy: 'network-only',
      });

      if (res.data) {
        const patientDetails = res.data?.getChatThread;

        return {
          patientData: patientDetails,
        };
      } else {
        return {
          patientData: null,
        };
      }
    } catch (error) {
      throw error;
    }
  },
);

const initialState: CommunicationStateModel = {
  patients: [],
  isLoading: false,
  offset: 0,
  limit: 10,
  totalCount: 0,
  paginationLoading: false,
  searchVal: '',
  chatHistory: [],
  chatLoading: false,
  pocForPhysician: [],
  patientLoading: false,
  pocLoading: false,
  patientData: null,
  updateRequestLoading: false,
  selectedRole: ChatRolesType.ai,
};

const communicationSlice = createSlice({
  name: 'communication',
  initialState,
  reducers: {
    onSetSelectedPatient(prevState, action: PayloadAction<ParsedData | null>) {
      const state = {
        ...prevState,
        patientData: action.payload,
      };

      return state;
    },
    onSetSelectedRole(prevState, action: PayloadAction<ChatRolesType>) {
      const state = {
        ...prevState,
        selectedRole: action.payload,
        chatHistory: [],
      };

      return state;
    },
    onSendMessage(prevState, action: PayloadAction<Message>) {
      const chatHistoryCopy = [...prevState.chatHistory];
      const {
        message,
        msgType,
        timestamp,
        userImage,
        userName,
        metaData,
        isPatient,
        mid,
        endBody,
      } = action.payload;

      if (prevState.selectedRole === ChatRolesType.ai) {
        const endBodyData = JSON.parse(endBody ?? '');
        const {
          created_at,
          is_ai,
          message,
          meta_data,
          msg_type,
          user_name,
          mid,
          profile_image,
        } = endBodyData as EndBodyData;

        chatHistoryCopy.push({
          timestamp: created_at,
          message,
          msgType: msg_type,
          userName: user_name,
          userImage: profile_image,
          metaData: (meta_data as any)?.readings as ReportSummaryData,
          mid,
          isAI: is_ai,
        });
      } else {
        chatHistoryCopy.push({
          timestamp,
          message,
          msgType,
          userName,
          userImage,
          metaData,
          isPatient,
          mid,
        });
      }

      let pocChatActivated = prevState.patientData?.pocChatActivated;
      let providerChatActivated = prevState.patientData?.providerChatActivated;
      if (prevState.selectedRole === ChatRolesType.physician) {
        providerChatActivated = true;
      } else if (prevState.selectedRole === ChatRolesType.poc) {
        pocChatActivated = true;
      }

      const state = {
        ...prevState,
        chatHistory: chatHistoryCopy,
        patientData: {
          ...prevState.patientData,
          pocChatActivated,
          providerChatActivated,
        } as ParsedData | null,
      };

      return state;
    },
    onUpdateAssignedPocId(prevState, action: PayloadAction<string>) {
      return {
        ...prevState,
        patientData: {
          ...prevState.patientData,
          assignedPocId: action.payload,
        } as ParsedData | null,
      };
    },
    onChangeUnreadCount(prevState, action: PayloadAction<string>) {
      const patients = [...prevState.patients];

      const selectedPatientInd = patients.findIndex(
        (p) => p.channel === action.payload,
      );
      const selectedPatient = { ...patients[selectedPatientInd] };
      selectedPatient.unreadCount = 0;
      patients[selectedPatientInd] = selectedPatient;

      return {
        ...prevState,
        patients,
      };
    },
  },
  extraReducers(builder) {
    builder
      .addCase(onFetchPatientsForCommunication.pending, (state, action) => {
        const { offset, search } = action.meta.arg || {};

        state.isLoading = !search && offset === 0;
        state.paginationLoading = offset > 0;
      })
      .addCase(onFetchPatientsForCommunication.fulfilled, (state, action) => {
        const { offset } = action.meta.arg || {};
        const patients = [...state.patients];

        state = {
          ...state,
          ...action.payload,
          patients:
            offset === 0
              ? action.payload.patients ?? []
              : [...patients, ...(action.payload.patients ?? [])],
        };

        return state;
      })
      .addCase(onFetchPatientsForCommunication.rejected, (state) => {
        state.isLoading = false;
        state.paginationLoading = false;
      })
      .addCase(onFetchAIChatHistory.pending, (state) => {
        state.chatLoading = true;
      })
      .addCase(onFetchAIChatHistory.fulfilled, (state, action) => {
        state = {
          ...state,
          chatHistory: action.payload?.chatHistory ?? [],
          chatLoading: false,
        };

        return state;
      })
      .addCase(onFetchAIChatHistory.rejected, (state) => {
        state.chatLoading = false;
        state.chatHistory = [];
      })
      .addCase(onFetchProviderChatHistory.pending, (state) => {
        state.chatLoading = true;
      })
      .addCase(onFetchProviderChatHistory.fulfilled, (state, action) => {
        state = {
          ...state,
          chatHistory: action.payload?.chatHistory ?? [],
          chatLoading: false,
        };

        return state;
      })
      .addCase(onFetchProviderChatHistory.rejected, (state) => {
        state.chatLoading = false;
        state.chatHistory = [];
      })
      .addCase(onFetchPOCsForPhysician.pending, (state) => {
        state.pocLoading = true;
      })
      .addCase(onFetchPOCsForPhysician.fulfilled, (state, action) => {
        state = {
          ...state,
          pocForPhysician: action.payload?.pocForPhysician ?? [],
          pocLoading: false,
        };

        return state;
      })
      .addCase(onFetchPOCsForPhysician.rejected, (state) => {
        state.pocLoading = false;
        state.pocForPhysician = [];
      })
      .addCase(onUpdateChatRequest.pending, (state) => {
        state.updateRequestLoading = true;
      })
      .addCase(onUpdateChatRequest.fulfilled, (prevState, action) => {
        const { status, assignToImage, assignToName } = action.meta.arg || {};
        const chatHistoryCopy = [...prevState.chatHistory];
        const lastMessageInd = chatHistoryCopy.length - 1;
        const obj = { ...chatHistoryCopy[lastMessageInd] };
        let pocChatActivated = prevState.patientData?.pocChatActivated;
        let providerChatActivated =
          prevState.patientData?.providerChatActivated;

        if (status === UpdateChatRequestType.accept) {
          obj.metaData = {
            ...obj.metaData,
            request_accepted: true,
            updated_at: dayjs().valueOf() / 1000,
            is_reassigned: false,
            physician_name: '',
            rejected_poc_name: '',
          } as PatientChatRequestData;

          if (prevState.selectedRole === ChatRolesType.physician) {
            providerChatActivated = true;
          } else if (prevState.selectedRole === ChatRolesType.poc) {
            pocChatActivated = true;
          }

          chatHistoryCopy[lastMessageInd] = obj;
        } else if (status === UpdateChatRequestType.assign) {
          obj.metaData = {
            ...obj.metaData,
            is_reassigned: true,
            updated_at: dayjs().valueOf() / 1000,
            assigned_to_name: assignToName,
            assigned_to_image: assignToImage,
            physician_name: '',
            rejected_poc_name: '',
            request_accepted: false,
          } as PatientChatRequestData;

          chatHistoryCopy[lastMessageInd] = obj;
        } else if (status === UpdateChatRequestType.reject) {
          obj.metaData = {
            ...obj.metaData,
            is_reassigned: true,
            updated_at: dayjs().valueOf() / 1000,
            physician_name: '',
            rejected_poc_name: '',
            request_accepted: false,
          } as PatientChatRequestData;

          chatHistoryCopy[lastMessageInd] = obj;
        } else if (status === UpdateChatRequestType.endChat) {
          if (prevState.selectedRole === ChatRolesType.physician) {
            providerChatActivated = false;
          } else if (prevState.selectedRole === ChatRolesType.poc) {
            pocChatActivated = false;
          }
        }

        return {
          ...prevState,
          chatHistory: chatHistoryCopy,
          updateRequestLoading: false,
          patientData: {
            ...prevState.patientData,
            pocChatActivated,
            providerChatActivated,
          } as ParsedData,
        };
      })
      .addCase(onUpdateChatRequest.rejected, (state) => {
        state.updateRequestLoading = false;
      })
      .addCase(onAddChatMessage.pending, () => {})
      .addCase(onAddChatMessage.fulfilled, (prevState) => {
        const chatHistoryCopy = [...prevState.chatHistory];
        const lastMessageInd = chatHistoryCopy.findLastIndex(
          (e) => e.msgType === MsgType.patientChatRequest,
        );
        if (lastMessageInd < 0) {
          return;
        }

        const obj = { ...chatHistoryCopy[lastMessageInd] };
        const metaData = (obj.metaData || {}) as PatientChatRequestData;
        if (!metaData.is_reassigned && !metaData.request_accepted) {
          obj.metaData = {
            ...obj.metaData,
            request_accepted: true,
            updated_at: dayjs().valueOf() / 1000,
            is_reassigned: false,
            physician_name: '',
            rejected_poc_name: '',
          } as PatientChatRequestData;
          chatHistoryCopy[lastMessageInd] = obj;

          return {
            ...prevState,
            chatHistory: chatHistoryCopy,
          };
        }
      })
      .addCase(onAddChatMessage.rejected, () => {})
      .addCase(onFetchChatThreadDetails.pending, (state) => {
        state.patientLoading = true;
      })
      .addCase(onFetchChatThreadDetails.fulfilled, (prevState, action) => {
        return {
          ...prevState,
          patientData: action.payload.patientData,
          patientLoading: false,
        };
      })
      .addCase(onFetchChatThreadDetails.rejected, (prevState) => {
        return { ...prevState, patientData: null, patientLoading: false };
      });
  },
});

export const {
  onSetSelectedPatient,
  onSetSelectedRole,
  onSendMessage,
  onUpdateAssignedPocId,
  onChangeUnreadCount,
} = communicationSlice.actions;

export default communicationSlice.reducer;
