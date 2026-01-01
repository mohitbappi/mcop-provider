import {
  ParsedData,
  ParsedPhysiciansResponse,
  PhysiciansResponse,
} from '@/lib/models/physiciansResponse';
import { fetchS3Image } from '@/utils/helpers';

export const getPhysiciansParser = async (
  data: object,
): Promise<ParsedPhysiciansResponse> => {
  const {
    data: resData,
    limit,
    offset,
    total_count,
  } = data as PhysiciansResponse;

  const parsedData = await Promise.all(
    resData.map(async (ele) => {
      let profileImage = '';
      if (ele?.profile_image) {
        profileImage = await fetchS3Image(ele?.profile_image ?? '', 'PROVIDER');
      }

      return {
        firstName: ele?.first_name,
        lastName: ele?.last_name,
        providerId: ele?.provider_id,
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
