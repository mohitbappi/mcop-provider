import {
  ParsedData,
  ParsedPatientsResponse,
  PatientsResponseModel,
} from '@/lib/models/patientsResponseModel';
import { fetchS3Image } from '@/utils/helpers';

export const getPatientsParser = async (
  data: object,
): Promise<ParsedPatientsResponse> => {
  const {
    data: resData,
    limit,
    offset,
    total_count,
  } = data as PatientsResponseModel;

  const parsedData = await Promise.all(
    resData.map(async (ele) => {
      let profileImage = '';
      if (ele?.profile_image) {
        profileImage = await fetchS3Image(ele?.profile_image ?? '', 'PATIENT');
      }

      return {
        patientName: ele?.patient_name,
        patientId: ele?.patient_id,
        profileImage,
      } as ParsedData;
    }),
  );

  return {
    data: parsedData,
    limit,
    offset,
    totalCount: total_count,
  };
};
