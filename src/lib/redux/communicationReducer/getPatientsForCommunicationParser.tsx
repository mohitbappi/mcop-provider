import {
  Data,
  ParsedPatientsForCommunicationResponse,
} from '@/lib/models/patientsForCommunicationResponseModel';

export const getPatientsForCommunicationParser = (
  data: Data[],
): ParsedPatientsForCommunicationResponse => {
  const parsedData = data.map((ele) => {
    const {
      is_archived,
      last_message,
      msg_time,
      patient_id,
      profile_image,
      user_name,
      assigned_physician_id,
      assigned_poc_id,
      channel,
      treatment_key,
      unread_count,
    } = ele || {};

    return {
      patientName: user_name,
      patientId: patient_id,
      profileImage: profile_image,
      isArchived: is_archived,
      lastMessage: last_message,
      msgTime: msg_time,
      assignedPocId: assigned_poc_id,
      assignedPhysicianId: assigned_physician_id,
      channel,
      treatmentKey: treatment_key,
      unreadCount: unread_count,
    };
  });

  return {
    data: parsedData,
  };
};
