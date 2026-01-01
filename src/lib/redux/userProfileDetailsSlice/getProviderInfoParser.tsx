import {
  ProviderInfoModel,
  ProviderInfoResponseModel,
} from '@/lib/models/providerInfoModel';
import {
  capitalizeFirstLetter,
  getDateFormattedFromString,
  getDaysOfShiftInString,
  getFormattedPhoneNumber,
} from '@/utils/helpers';

export const getProviderInfoParser = (data: object): ProviderInfoModel => {
  const {
    gender,
    profile_image,
    dob,
    email,
    first_name,
    last_name,
    is_substitute,
    patient_assigned,
    provider_assigned,
    phone_number,
    practice,
    schedule,
    provider_id,
  } = data as ProviderInfoResponseModel;

  return {
    gender: capitalizeFirstLetter(gender),
    profileImage: profile_image,
    dob,
    email,
    firstName: first_name,
    lastName: last_name,
    isSubstitute: is_substitute,
    patientAssigned: patient_assigned,
    providerAssigned: provider_assigned,
    phoneNumber: getFormattedPhoneNumber(phone_number),
    practice,
    schedule: {
      startTime: getDateFormattedFromString(
        schedule?.start_time ?? '',
        'hh:mm A',
      ),
      endTime: getDateFormattedFromString(schedule?.end_time ?? '', 'hh:mm A'),
      daysOfWeek:
        schedule?.days_of_week?.map((e: number) => getDaysOfShiftInString(e)) ??
        [],
    },
    providerId: provider_id,
  };
};
