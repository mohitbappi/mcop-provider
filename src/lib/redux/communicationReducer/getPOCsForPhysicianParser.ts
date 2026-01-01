import {
  Data,
  ParsedPOCsForPhysicianParserResponse,
} from '@/lib/models/pocForPhysicianParserResponseModel';

export const getPOCsForPhysicianParser = (
  data: Data[],
): ParsedPOCsForPhysicianParserResponse => {
  const parsedData = data.map((ele) => {
    const { first_name, last_name, provider_id, profile_image } = ele || {};

    return {
      providerId: provider_id,
      firstName: first_name,
      lastName: last_name,
      profileImage: profile_image,
    };
  });

  return {
    data: parsedData,
  };
};
