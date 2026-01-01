import {
  ChatHistoryResponse,
  ParsedChatHistoryResponse,
} from '@/lib/models/aiChatHistoryResponse';

export const getChatHistoryParser = (
  data: ChatHistoryResponse[],
): ParsedChatHistoryResponse[] => {
  const res: ParsedChatHistoryResponse[] = [];

  data.map((ele) => {
    const {
      channel,
      created_at,
      message,
      meta_data,
      msg_type,
      profile_image,
      user_id,
      user_name,
      is_ai = false,
      is_patient = false,
      mid,
    } = ele || {};

    res.push({
      channel,
      timestamp: created_at,
      isAI: is_ai,
      message,
      msgType: msg_type,
      userImage: profile_image,
      userId: user_id,
      userName: user_name,
      metaData: JSON.parse(meta_data),
      isPatient: is_patient,
      mid,
    });
  });

  return res;
};
