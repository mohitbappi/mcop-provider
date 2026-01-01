import { RegexType } from '@/utils/enums';

export const getNameErrorTexts = (type: string): string[] => {
  return [
    `${type} should be between 2-100 characters.`,
    `${type} should contain only letters.`,
  ];
};

export const getCommonErrors = (type: string): string[] => {
  return [`${type} is required`, `Please enter a valid ${type.toLowerCase()}.`];
};

export const getDropdownError = (): string[] => {
  return ['Please select a valid input.'];
};

export const validateEmergencyNameText = (
  value: string,
  type: string,
): string => {
  if (!getRegex(RegexType.blankText).test(value)) {
    return getCommonErrors(type)[0];
  }
  if (!getRegex(RegexType.noNumbers).test(value)) {
    return getNameErrorTexts(type)[1];
  }
  if (!getRegex(RegexType.atLeast2CharactersWithSpace).test(value)) {
    return getNameErrorTexts(type)[0];
  }

  return '';
};

export const validateDropdownText = (value: string): string => {
  if (!getRegex(RegexType.blankText).test(value)) {
    return getDropdownError()[0];
  }

  return '';
};

export const validateMobileText = (value: string, type: string): string => {
  if (!getRegex(RegexType.blankText).test(value)) {
    return getCommonErrors(type)[0];
  }
  if (!getRegex(RegexType.contactNo).test(value)) {
    return getCommonErrors(type)[1];
  }

  return '';
};

export const validateEmailText = (value: string, type: string): string => {
  if (!getRegex(RegexType.blankText).test(value)) {
    return getCommonErrors(type)[0];
  }
  if (!getRegex(RegexType.email).test(value)) {
    return getCommonErrors(type)[1];
  }

  return '';
};

export const checkIsValid = (msg: string): boolean => {
  return msg.length === 0;
};

export const getRegex = (type: RegexType): RegExp => {
  switch (type) {
    case RegexType.blankText:
      return /^\S.*$/;
    case RegexType.atLeast2Characters:
      return /^[a-zA-Z]{2,100}$/;
    case RegexType.atLeast2CharactersWithSpace:
      return /^[a-zA-Z]{2,100}( [a-zA-Z]{2,100})*?$/;
    case RegexType.noNumbers:
      return /^[a-zA-Z ]+$/;
    case RegexType.email:
      return /^(?!.*\s)[a-zA-Z0-9](\.?\+?[a-zA-Z0-9]+)*@[a-zA-Z0-9]+\.[a-zA-Z]{2,}(\.[a-zA-Z]{2,})?$/;
    case RegexType.contactNo:
      return /^\d{10}$/;
    default:
      return /^\S.*$/;
  }
};

export const validateNameText = (value: string, type: string): string => {
  if (!getRegex(RegexType.blankText).test(value)) {
    return getCommonErrors(type)[0];
  }
  if (!getRegex(RegexType.noNumbers).test(value)) {
    return getNameErrorTexts(type)[1];
  }
  if (!getRegex(RegexType.atLeast2Characters).test(value)) {
    return getNameErrorTexts(type)[0];
  }

  return '';
};
