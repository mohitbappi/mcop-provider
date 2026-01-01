import { gql } from '@apollo/client';

export const getPatientsForCommunicationQuery = gql`
  query GetChatThreads(
    $offset: Int
    $limit: Int
    $chat_status: ChatStatus
    $search: String
  ) {
    getChatThreads(
      chat_status: $chat_status
      offset: $offset
      limit: $limit
      search: $search
    ) {
      patient_id
      user_name
      last_message
      msg_type
      msg_time
      is_archived
      profile_image
      provider_chat_activated
      poc_chat_activated
      assigned_poc_id
      assigned_physician_id
      channel
      treatment_key
      unread_count
    }
  }
`;

export const getAIChatHistoryQuery = gql`
  query GetAIChatHistory($user_id: Int!, $order_type: OrderType) {
    getAIChatHistory(user_id: $user_id, order_type: $order_type) {
      channel
      created_at
      user_id
      is_ai
      message
      user_name
      profile_image
      meta_data
      msg_type
    }
  }
`;

export const getProviderChatHistoryQuery = gql`
  query GetChatHistory(
    $user_id: Int!
    $chat_type: ChatType!
    $order_type: OrderType
  ) {
    getChatHistory(
      user_id: $user_id
      chat_type: $chat_type
      order_type: $order_type
    ) {
      channel
      created_at
      user_id
      message
      user_name
      profile_image
      meta_data
      msg_type
      is_patient
      mid
    }
  }
`;

export const fetchMessageSubscription = /* GraphQL */ `
	 subscription OnMessageAdded($user_id: Int!, $chat_type: ChatType!) {
    onMessageAdded(chat_type: $chat_type, user_id: $user_id) {
      created_at
      is_patient
      message
      meta_data
      profile_image
      msg_type
      user_name
      user_id
      chat_type
      mid
    }
  }
` as GeneratedSubscription<SubscriptionArgs, SubscriptionCallbackPayload>;

export const fetchAiMessageSubscription = /* GraphQL */ `
	 subscription OnStreamAdded($channel: String!) {
    onStreamAdded(channel: $channel) {
        mid
        channel
        chunk
        end_body
    }
  }
` as GeneratedSubscription<SubscriptionArgs, SubscriptionCallbackPayload>;

export type GeneratedSubscription<InputType, OutputType> = string & {
  __generatedSubscriptionInput: InputType;
  __generatedSubscriptionOutput: OutputType;
};

export interface SubscriptionArgs {}

export interface SubscriptionCallbackPayload {}

export const getPOCsForPhysicianQuery = gql`
  query GetProviders(
    $physician_id: String!
    $limit: Int!
    $offset: Int!
    $search: String
  ) {
    getProviders(
      filters: {
        under_physician: $physician_id
        limit: $limit
        offset: $offset
        search: $search
      }
    ) {
      data {
        provider_id
        first_name
        last_name
        profile_image
      }
    }
  }
`;

export const updateChatRequestMutation = gql`
  mutation UpdateChatRequest(
    $status: StatusType!
    $user_id: Int!
    $assign_to: String
    $provider_id: String
    $mid: String
  ) {
    updateChatRequest(
      status: $status
      user_id: $user_id
      provider_id: $provider_id
      assign_to: $assign_to
      mid: $mid
    ) {
      success
    }
  }
`;

export const addChatMessageMutation = gql`
  mutation AddChatMessage(
    $chat_type: ChatType!
    $chat_input: ProviderChatUserInput!
  ) {
    addChatMessage(chat_type: $chat_type, chat_input: $chat_input) {
      chat_type
      channel
      created_at
      event_id
      user_id
      is_ai
      is_patient
      message
      user_name
      profile_image
      meta_data
      msg_type
      mid
    }
  }
`;

export const getPatientDetailsQuery = gql`
  query GetChatThread($patient_id: String!) {
    getChatThread(patient_id: $patient_id) {
      patientId: patient_id
      profileImage: profile_image
      patientName: user_name
      treatmentKey: treatment_key
      lastMessage: last_message
      msgTime: msg_time
      isArchived: is_archived
      assignedPocId: assigned_poc_id
      assignedPhysicianId: assigned_physician_id
      providerChatActivated: provider_chat_activated
      pocChatActivated: poc_chat_activated
      channel
    }
  }
`;
