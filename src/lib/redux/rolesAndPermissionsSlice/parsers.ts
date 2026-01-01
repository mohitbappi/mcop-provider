import {
  ParsedProvidersData,
  ParsedProvidersResponse,
  ProvidersResponse,
} from '@/lib/models/providersModel';

export const getProvidersParser = (data: object): ParsedProvidersResponse => {
  const {
    data: resData,
    limit,
    offset,
    total_count,
  } = data as ProvidersResponse;

  const parsedData = resData?.map(
    (ele) =>
      ({
        firstName: ele.first_name,
        lastName: ele.last_name,
        providerId: ele.provider_id,
        profileImage: ele.profile_image ?? '',
        dob: ele.dob,
        email: ele.email,
        practice: ele.practice,
        phoneNumber: ele.phone_number,
        patientAssigned: ele.patient_assigned,
        providerAssigned: ele.provider_assigned,
        gender: ele.gender,
        role: ele.role,
        isSubstitute: ele.is_substitute,
        addedBy: ele.added_by,
        createdAt: ele.created_at,
        id: ele.id
      }) as ParsedProvidersData,
  );

  return {
    data: parsedData,
    limit,
    offset,
    totalCount: total_count,
  };
};
