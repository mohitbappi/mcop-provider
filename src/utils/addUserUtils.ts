import { AddUserStateModel } from '@/lib/models/addUserStateModel';
import { FormFields, ProviderRoleTypes } from '@/utils/enums';

import {
  convertDateStringToEpochSec,
  convertTimeStringToEpochSec,
  getDaysOfShiftInInt,
} from './helpers';

import {
  validateNameText,
  checkIsValid,
  validateDropdownText,
  validateEmailText,
  validateEmergencyNameText,
  validateMobileText,
} from '@/utils/validatorUtils';

export const getGenders = (t: any) => {
  return [
    { id: 'Male', label: t('male') },
    { id: 'Female', label: t('female') },
    { id: 'Other', label: t('other') },
  ];
};

export const getSurgeryType = (t: any) => {
  return [
    { id: 'TKR', label: t('tkr') },
    { id: 'THR', label: t('thr') },
  ];
};

export const getPractice = () => {
  return [
    { id: 'ORTHO', label: 'Ortho' },
    { id: 'NEURO', label: 'Neuro' },
  ];
};

export const getShiftDays = (t: any) => {
  return [
    { id: 'Mon', label: t('mon') },
    { id: 'Tue', label: t('tue') },
    { id: 'Wed', label: t('wed') },
    { id: 'Thu', label: t('thu') },
    { id: 'Fri', label: t('fri') },
    { id: 'Sat', label: t('sat') },
    { id: 'Sun', label: t('sun') },
  ];
};

export const getSurgeryLocation = (t: any, surgeryType: string) => {
  switch (surgeryType) {
    case 'TKR':
      return [
        { id: 'Right Knee', label: t('rightKnee') },
        { id: 'Left Knee', label: t('leftKnee') },
        { id: 'Both Knee', label: t('bothKnee') },
      ];
    case 'THR':
      return [
        { id: 'Right Hip', label: t('rightHip') },
        { id: 'Left Hip', label: t('leftHip') },
        { id: 'Both Hips', label: t('bothHips') },
      ];
    default:
      return [{ id: '1', label: t('pleaseSelectSurgeryType') }];
  }
};

export const getFieldsToValidate = (
  userRole: ProviderRoleTypes,
  performValidationOnFields: FormFields[],
) => {
  let performValidationOnCommonFields: FormFields[] = [
    FormFields.firstName,
    FormFields.lastName,
    FormFields.gender,
    FormFields.dob,
    FormFields.email,
    FormFields.contactNumber,
  ];
  switch (userRole) {
    case ProviderRoleTypes.patient:
      performValidationOnFields = [
        ...performValidationOnCommonFields,
        FormFields.emergencyContactName,
        FormFields.emergencyContactNumber,
        FormFields.surgeryType,
        FormFields.surgeryLocation,
        FormFields.surgeon,
        FormFields.surgeryDate,
      ];

      return performValidationOnFields;
    case ProviderRoleTypes.poc:
      performValidationOnFields = [
        ...performValidationOnCommonFields,
        FormFields.pocAssignedUnder,
      ];

      return performValidationOnFields;
    case ProviderRoleTypes.physician:
    case ProviderRoleTypes.admin:
      performValidationOnFields = [
        ...performValidationOnCommonFields,
        FormFields.practice,
      ];

      return performValidationOnFields;
    case ProviderRoleTypes.substitute:
      performValidationOnFields = [
        ...performValidationOnCommonFields,
        FormFields.practice,
        FormFields.shiftDays,
        FormFields.shiftEndTime,
        FormFields.shiftStartTime,
        FormFields.substitutingFor,
      ];

      return performValidationOnFields;
    default:
      return performValidationOnFields;
  }
};

export const getRequestPayload = (
  userRole: ProviderRoleTypes,
  state: AddUserStateModel,
) => {
  let payload: object = {
    first_name: state.firstName.value,
    last_name: state.lastName.value,
    dob: state.dob.value,
    email: state.email.value.toLowerCase(),
    phone_number: `+1${state.contactNumber.value}`,
    gender: state.gender.value,
  };

  switch (userRole) {
    case ProviderRoleTypes.patient:
      payload = {
        ...payload,
        emergency_contact: {
          name: state.emergencyContactName.value,
          phone_number: `+1${state.emergencyContactNumber.value}`,
        },
        treatment_attributes: {
          surgery_type: state.surgeryType.value,
          surgery_location: state.surgeryLocation.value
            .split(' ')[0]
            .toUpperCase(),
          physician: state.surgeon.value,
          surgery_date: convertDateStringToEpochSec(state.surgeryDate.value),
        },
      };
      return payload;
    case ProviderRoleTypes.poc:
      payload = {
        ...payload,
        patients: state.assignPatients.value?.split(','),
        physicians: state.pocAssignedUnder.value?.split(','),
      };
      return payload;
    case ProviderRoleTypes.physician:
    case ProviderRoleTypes.admin:
      payload = {
        ...payload,
        practice: state.practice.value,
        patients: state.assignPatients.value?.split(','),
        subordinates: state.assignSubordinates.value?.split(','),
      };
      return payload;
    case ProviderRoleTypes.substitute:
      payload = {
        ...payload,
        practice: state.practice.value,
        substitute_schedule: {
          start_time: convertTimeStringToEpochSec(state.shiftStartTime.value),
          end_time: convertTimeStringToEpochSec(state.shiftEndTime.value),
          days_of_week: state.shiftDays.value
            ?.split(',')
            ?.map((e) => getDaysOfShiftInInt(e)),
        },
        substitutes_for: state.substitutingFor.value?.split(','),
      };
      return payload;
    default:
      return payload;
  }
};

export const onUpdateState = (
  userRole: ProviderRoleTypes,
  prevState: AddUserStateModel,
): { updatedState: AddUserStateModel; isValid: boolean[] } => {
  let state = { ...prevState };

  let performValidationOnFields: FormFields[] = [];
  let isValid: boolean[] = [];
  performValidationOnFields = getFieldsToValidate(
    userRole,
    performValidationOnFields,
  );

  for (let i = 0; i < performValidationOnFields.length; i++) {
    let ele: FormFields = performValidationOnFields[i];
    switch (ele) {
      case FormFields.firstName:
        var errorMsg = validateNameText(state.firstName.value, 'First name');
        isValid.push(checkIsValid(errorMsg));

        let firstName = { ...state.firstName };
        firstName.errorMessage = errorMsg;
        state.firstName = firstName;
        break;
      case FormFields.lastName:
        var errorMsg = validateNameText(state.lastName.value, 'Last name');
        isValid.push(checkIsValid(errorMsg));

        let lastName = { ...state.lastName };
        lastName.errorMessage = errorMsg;
        state.lastName = lastName;
        break;
      case FormFields.gender:
        var errorMsg = validateDropdownText(state.gender.value);
        isValid.push(checkIsValid(errorMsg));

        let gender = { ...state.gender };
        gender.errorMessage = errorMsg;
        state.gender = gender;
        break;
      case FormFields.dob:
        var errorMsg = validateDropdownText(state.dob.value);
        isValid.push(checkIsValid(errorMsg));

        let dob = { ...state.dob };
        dob.errorMessage = errorMsg;
        state.dob = dob;
        break;
      case FormFields.email:
        var errorMsg = validateEmailText(state.email.value, 'Email');
        isValid.push(checkIsValid(errorMsg));

        let email = { ...state.email };
        email.errorMessage = errorMsg;
        state.email = email;
        break;
      case FormFields.contactNumber:
        var errorMsg = validateMobileText(
          state.contactNumber.value,
          'Contact number',
        );
        isValid.push(checkIsValid(errorMsg));

        let contactNumber = { ...state.contactNumber };
        contactNumber.errorMessage = errorMsg;
        state.contactNumber = contactNumber;
        break;
      case FormFields.emergencyContactName:
        var errorMsg = validateEmergencyNameText(
          state.emergencyContactName.value,
          'Emergency contact name',
        );
        isValid.push(checkIsValid(errorMsg));

        let emergencyContactName = { ...state.emergencyContactName };
        emergencyContactName.errorMessage = errorMsg;
        state.emergencyContactName = emergencyContactName;
        break;
      case FormFields.emergencyContactNumber:
        var errorMsg = validateMobileText(
          state.emergencyContactNumber.value,
          'Emergency contact number',
        );
        isValid.push(checkIsValid(errorMsg));

        let emergencyContactNumber = { ...state.emergencyContactNumber };
        emergencyContactNumber.errorMessage = errorMsg;
        state.emergencyContactNumber = emergencyContactNumber;
        break;
      case FormFields.surgeryType:
        var errorMsg = validateDropdownText(state.surgeryType.value);
        isValid.push(checkIsValid(errorMsg));

        let surgeryType = { ...state.surgeryType };
        surgeryType.errorMessage = errorMsg;
        state.surgeryType = surgeryType;
        break;
      case FormFields.surgeryLocation:
        var errorMsg = validateDropdownText(state.surgeryLocation.value);
        isValid.push(checkIsValid(errorMsg));

        let surgeryLocation = { ...state.surgeryLocation };
        surgeryLocation.errorMessage = errorMsg;
        state.surgeryLocation = surgeryLocation;
        break;
      case FormFields.surgeon:
        var errorMsg = validateDropdownText(state.surgeon.value);
        isValid.push(checkIsValid(errorMsg));

        let surgeon = { ...state.surgeon };
        surgeon.errorMessage = errorMsg;
        state.surgeon = surgeon;
        break;
      case FormFields.surgeryDate:
        var errorMsg = validateDropdownText(state.surgeryDate.value);
        isValid.push(checkIsValid(errorMsg));

        let surgeryDate = { ...state.surgeryDate };
        surgeryDate.errorMessage = errorMsg;
        state.surgeryDate = surgeryDate;
        break;
      case FormFields.assignPatients:
        var errorMsg = validateDropdownText(state.assignPatients.value);
        isValid.push(checkIsValid(errorMsg));

        let assignPatients = { ...state.assignPatients };
        assignPatients.errorMessage = errorMsg;
        state.assignPatients = assignPatients;
        break;
      case FormFields.pocAssignedUnder:
        var errorMsg = validateDropdownText(state.pocAssignedUnder.value);
        isValid.push(checkIsValid(errorMsg));

        let pocAssignedUnder = { ...state.pocAssignedUnder };
        pocAssignedUnder.errorMessage = errorMsg;
        state.pocAssignedUnder = pocAssignedUnder;
        break;
      case FormFields.assignSubordinates:
        var errorMsg = validateDropdownText(state.assignSubordinates.value);
        isValid.push(checkIsValid(errorMsg));

        let assignSubordinates = { ...state.assignSubordinates };
        assignSubordinates.errorMessage = errorMsg;
        state.assignSubordinates = assignSubordinates;
        break;
      case FormFields.practice:
        var errorMsg = validateDropdownText(state.practice.value);
        isValid.push(checkIsValid(errorMsg));

        let practice = { ...state.practice };
        practice.errorMessage = errorMsg;
        state.practice = practice;
        break;
      case FormFields.shiftDays:
        var errorMsg = validateDropdownText(state.shiftDays.value);
        isValid.push(checkIsValid(errorMsg));

        let shiftDays = { ...state.shiftDays };
        shiftDays.errorMessage = errorMsg;
        state.shiftDays = shiftDays;
        break;
      case FormFields.shiftStartTime:
        var errorMsg = validateDropdownText(state.shiftStartTime.value);
        isValid.push(checkIsValid(errorMsg));

        let shiftStartTime = { ...state.shiftStartTime };
        shiftStartTime.errorMessage = errorMsg;
        state.shiftStartTime = shiftStartTime;
        break;
      case FormFields.shiftEndTime:
        var errorMsg = validateDropdownText(state.shiftEndTime.value);
        isValid.push(checkIsValid(errorMsg));

        let shiftEndTime = { ...state.shiftEndTime };
        shiftEndTime.errorMessage = errorMsg;
        state.shiftEndTime = shiftEndTime;
        break;
      case FormFields.substitutingFor:
        var errorMsg = validateDropdownText(state.substitutingFor.value);
        isValid.push(checkIsValid(errorMsg));

        let substitutingFor = { ...state.substitutingFor };
        substitutingFor.errorMessage = errorMsg;
        state.substitutingFor = substitutingFor;
        break;

      default:
        break;
    }
  }
  return { updatedState: state, isValid: isValid };
};
