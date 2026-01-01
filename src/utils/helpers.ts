import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import { ProviderRoleTypes, ToastType } from './enums';
import { AlertColor } from '@mui/material';
import { client } from '@/lib/api/apolloConfig';
import { getS3SignedUrl } from '@/lib/api/graphqlQueries/teamsGql';
import { getUrl } from 'aws-amplify/storage';
import { PDFDocument } from 'pdf-lib';
import NodeRSA from 'node-rsa';
import { ReadonlyURLSearchParams } from 'next/navigation';
import LocalStorageService from '@/utils/persistantStorage';
import { RolesConfig } from '@/lib/models/globalStateModel';

export const convertDateStringToEpochSec = (date: string) => {
  return dayjs(date).unix();
};

export const getPainScoreText: (painAvg: number, t: any) => string = (
  painAvg: number,
  t: any,
) => {
  if (painAvg > 70) {
    return t('severe').toString();
  } else if (painAvg > 35) {
    return t('moderate').toString();
  } else {
    return t('low').toString();
  }
};

export const getNewPainScore: (painAvg: number) => number = (
  painAvg: number,
) => {
  if (painAvg != null) {
    if (painAvg > 70) {
      return 3;
    } else if (painAvg > 35) {
      return 2;
    } else {
      return 1;
    }
  } else return -1;
};

export const getNewPainScoreText: (pain: number, t: any) => string = (
  pain: number,
  t: any,
) => {
  switch (pain) {
    case 3:
      return t('severe').toString();
    case 2:
      return t('moderate').toString();
    case 1:
      return t('low').toString();
    default:
      return '-';
  }
};

export const getFirstLettersOfEachWord = (input: string): string => {
  return input
    ?.split(' ')
    ?.map((word) => word.substring(0, 1))
    ?.join('');
};

export const getPOD = (treatmentStartDate?: number): number => {
  if (treatmentStartDate === undefined || treatmentStartDate === null) {
    return 0;
  }
  const treatmentStartDateInDate = new Date(treatmentStartDate * 1000);
  const today = new Date();
  const difference = today.getTime() - treatmentStartDateInDate.getTime();
  const differenceInDays = Math.floor(difference / (1000 * 3600 * 24));

  if (differenceInDays > 14) {
    return 14;
  }
  if (differenceInDays < 0) {
    return 0;
  }
  return differenceInDays;
};

export const normalisePOD = (pod?: number | null): number => {
  if (pod === undefined || pod === null) {
    return 0;
  }
  if (pod < 0) {
    return 0;
  }
  return pod;
};

export const getAge = (birthDateString: string): string | null => {
  if (birthDateString === '') return null;

  const birthDate = dayjs(birthDateString);
  const currentDate = dayjs();

  const age = currentDate.diff(birthDate, 'year');

  return isNaN(age) ? null : age.toString();
};

export const getDateFormattedFromString = (
  date: string | number,
  template: string,
  toUTC = false,
  toUSA = false,
): string => {
  dayjs.extend(utc);
  dayjs.extend(timezone);
  if (!date) return '';

  let dateTime;
  if (typeof date === 'number') {
    if (toUTC) {
      dateTime = dayjs.unix(date).utc();
    } else if (toUSA) {
      dateTime = dayjs.unix(date).tz('America/Chicago');
    } else {
      dateTime = dayjs.unix(date);
    }
  } else {
    if (toUTC) {
      dateTime = dayjs(date).utc();
    } else if (toUSA) {
      dateTime = dayjs(date).tz('America/Chicago');
    } else {
      dateTime = dayjs(date);
    }
  }

  const formattedDate = dateTime.format(template);
  return formattedDate;
};

export const capitalizeFirstLetter = (str: string): string => {
  if (!str) return str; // Handle empty string case
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const capitalizeFirstLetterOfEachWord = (name: string) => {
  return name
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

export const getRolesUsingString = (role: string) => {
  switch (role) {
    case ProviderRoleTypes.patient.toString():
      return ProviderRoleTypes.patient;
    case ProviderRoleTypes.physician.toString():
      return ProviderRoleTypes.physician;
    case ProviderRoleTypes.poc.toString():
      return ProviderRoleTypes.poc;
    case ProviderRoleTypes.substitute.toString():
      return ProviderRoleTypes.substitute;
    case ProviderRoleTypes.admin.toString():
      return ProviderRoleTypes.admin;
    default:
      return ProviderRoleTypes.patient;
  }
};

export const getToastType = (toastType: ToastType): AlertColor => {
  switch (toastType) {
    case ToastType.success:
      return 'success';
    case ToastType.error:
      return 'error';
    case ToastType.warning:
      return 'warning';
    default:
      return 'error';
  }
};

export const convertTimeStringToEpochSec = (time: string) => {
  const currentDate = dayjs();
  const specificTime = dayjs(currentDate.format('YYYY-MM-DD') + ' ' + time);
  const epochTimestamp = specificTime.valueOf();

  return epochTimestamp / 1000;
};

export const getDaysOfShiftInInt = (day: string): number => {
  switch (day) {
    case 'Mon':
      return 0;
    case 'Tue':
      return 1;
    case 'Wed':
      return 2;
    case 'Thu':
      return 3;
    case 'Fri':
      return 4;
    case 'Sat':
      return 5;
    case 'Sun':
      return 6;
    default:
      return 0;
  }
};

export const getDaysOfShiftDayjsMapping = (day: number): number => {
  switch (day) {
    case 0:
      return 1;
    case 1:
      return 2;
    case 2:
      return 3;
    case 3:
      return 4;
    case 4:
      return 5;
    case 5:
      return 6;
    case 6:
      return 0;
    default:
      return 1;
  }
};

export const fetchImageUrl = async (imgKey: string, imageType: string) => {
  if (!imgKey) {
    return '';
  }
  let persistentStorage = LocalStorageService.getInstance();
  const storageKey = `${imgKey}_${imageType}`;
  const value = persistentStorage.getItem(storageKey);
  if (value) {
    return value;
  }
  try {
    const { data } = await client.query({
      query: getS3SignedUrl,
      variables: {
        imageKey: imgKey,
        imageType: imageType,
      },
    });
    if (data?.getS3SignedUrl) {
      const imageUrl = data.getS3SignedUrl;
      const decodedUrl = decodeURIComponent(imageUrl);
      persistentStorage.setItem(storageKey, decodedUrl, 15);
      return decodedUrl;
    } else {
      return '';
    }
  } catch (e) {
    throw e;
  }
};

export const fetchS3Image = async (
  imageKey: string,
  imageType: 'default' | 'PROVIDER' | 'PATIENT',
): Promise<string> => {
  try {
    if (imageType !== 'default' && imageKey) {
      return await fetchImageUrl(imageKey, imageType);
    } else {
      const imageUrlResult = await getUrl({
        key: imageKey,
        options: { validateObjectExistence: true },
      });

      return imageUrlResult.url.toString();
    }
  } catch (e) {
    console.error(`Error fetching image from S3: ${e}`);
    return '';
  }
};

export const appendEllipses = (str: string, maxLength: number = 24): string => {
  if (str.length <= maxLength) {
    return str;
  }
  return str.slice(0, maxLength) + '...';
};

export const getFirstName = (fullName: string): string => {
  const trimmedName = fullName?.trim();

  if (trimmedName === '') {
    return '';
  }

  const nameParts = trimmedName?.split(/\s+/);

  return nameParts?.[0];
};

export const getDaysOfShiftInString = (day: number): string => {
  switch (day) {
    case 0:
      return 'Mon';
    case 1:
      return 'Tue';
    case 2:
      return 'Wed';
    case 3:
      return 'Thu';
    case 4:
      return 'Fri';
    case 5:
      return 'Sat';
    case 6:
      return 'Sun';
    default:
      return 'Mon';
  }
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  let copied = false;

  if (!navigator.clipboard) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;

    try {
      document.execCommand('copy');
      copied = true;
    } catch (err) {
      console.error('Failed to copy: ', err);
      copied = false;
    }
    document.body.removeChild(textarea);
  }

  try {
    await navigator.clipboard.writeText(text);

    copied = true;
  } catch (err) {
    copied = false;
  }

  return copied;
};

export const openEmailClient = (email: string): any => {
  const mailtoLink = `mailto:${email}`;
  window.location.href = mailtoLink;
};

export const openPhoneClient = (phoneNumber: string): any => {
  const phoneLink = `tel:${phoneNumber}`;
  window.location.href = phoneLink;
};

export const getFormattedPhoneNumber = (phoneNumber: string): string => {
  const regex = /^\+1(\d{3})(\d{3})(\d{4})$/;
  const formattedPhoneNumber = phoneNumber.replace(regex, '+1 $1 $2 $3');

  return formattedPhoneNumber;
};

export const parseAWSDateTime = (
  awsDateTime: string,
  format: string = 'MMM D, YYYY',
): string | Error => {
  const date = dayjs(awsDateTime);

  if (!date.isValid()) {
    return '';
  }

  return date.format(format);
};

export const downloadFileProgress = async (
  url: string,
  onProgress: (progress: number) => void,
): Promise<Uint8Array> => {
  const response = await fetch(url);
  if (!response.body) {
    throw new Error('ReadableStream not supported in this browser.');
  }

  const reader = response.body.getReader();
  const contentLength = +(response.headers.get('Content-Length') ?? 0);
  let receivedLength = 0;
  const chunks: Uint8Array[] = [];

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    if (value) {
      chunks.push(value);
      receivedLength += value.length;
      const progress = (receivedLength / contentLength) * 100;
      onProgress(progress);
    }
  }

  const concatenatedChunks = new Uint8Array(receivedLength);
  let position = 0;
  for (const chunk of chunks) {
    concatenatedChunks.set(chunk, position);
    position += chunk.length;
  }

  return concatenatedChunks;
};

export const getPdfMetadata = async (pdfUrl: string) => {
  try {
    // Fetch the PDF
    const response = await fetch(pdfUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const arrayBuffer = await response.arrayBuffer();

    // Load the PDF
    const pdfDoc = await PDFDocument.load(arrayBuffer);

    // Get the number of pages
    const pagesCount = pdfDoc.getPageCount();

    // Get the file size
    const fileSize = arrayBuffer.byteLength;

    return { pages: pagesCount, size: fileSize };
  } catch (error) {
    console.error('Error fetching PDF info:', error);
    return { pages: 0, size: 0 };
  }
};

export const encryptPassword = (
  password: string,
  secretKey: string,
): string => {
  try {
    const key = `-----BEGIN PUBLIC KEY-----\n${secretKey}\n-----END PUBLIC KEY-----`;
    const publicKey = new NodeRSA(key, 'pkcs8-public', {
      encryptionScheme: {
        scheme: 'pkcs1_oaep',
        hash: 'sha1',
      },
    });
    const encrypted = publicKey.encrypt(password, 'base64');

    return encrypted;
  } catch (e) {
    return '';
  }
};

export const getDobRange = (
  values: number[],
  unit: dayjs.ManipulateType = 'year',
): string[] => {
  if (values.length === 0) {
    return [];
  }

  const currentDate = dayjs();

  if (values.length !== 2) {
    throw new Error('Array must contain exactly 2 numbers.');
  }

  const startDate = currentDate
    .subtract(values[1] + 1, unit)
    .subtract(1, 'day')
    .format('YYYY-MM-DD');

  const endDate = currentDate.subtract(values[0], unit).format('YYYY-MM-DD');

  return [startDate, endDate];
};

const countryCodes = [
  '+1', // USA and Canada
  '+44', // UK
  '+91', // India
];
const countryCodeLengths = Object.fromEntries(
  countryCodes.map((code) => [code, code.length]),
);

// Function to remove the country code from a phone number
export const removeCountryCode = (phoneNumber: string): string => {
  for (const countryCode in countryCodeLengths) {
    if (phoneNumber.startsWith(countryCode)) {
      const phoneWithoutCountryCode = phoneNumber.slice(
        countryCodeLengths[countryCode],
      );
      return phoneWithoutCountryCode.replace(/\s+/g, '');
    }
  }
  // Return the original number if no matching country code is found
  return phoneNumber.replace(/\s+/g, '');
};

export const getSurgeryLocation = (t: any, surgeryType: string) => {
  switch (surgeryType) {
    case 'TKR':
      return [
        { id: 'Right Side', label: t('rightKnee') },
        { id: 'Left Side', label: t('leftKnee') },
        { id: 'Both Sides', label: t('bothKnee') },
      ];
    case 'THR':
      return [
        { id: 'Right Side', label: t('rightHip') },
        { id: 'Left Side', label: t('leftHip') },
        { id: 'Both Sides', label: t('bothHips') },
      ];
    default:
      return [{ id: '1', label: t('pleaseSelectSurgeryType') }];
  }
};

export const getAlphabets = (): string[] => {
  const alphabets: string[] = Array.from({ length: 26 }, (_, index) => {
    return String.fromCharCode('A'.charCodeAt(0) + index);
  });
  return alphabets;
};

export const generateShades = (r: number, g: number, b: number): string[] => {
  const rgbToHex = (r: number, g: number, b: number): string => {
    const toHex = (n: number) => n.toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  };

  const generateShade = (
    rgb: [number, number, number],
    factor: number,
  ): [number, number, number] => {
    return rgb.map((channel) =>
      Math.min(Math.max(Math.round(channel * factor), 0), 255),
    ) as [number, number, number];
  };

  const shades: string[] = [];
  const rgb: [number, number, number] = [r, g, b];

  for (let i = 0; i < 6; i++) {
    const factor = 1 - i * 0.1;
    const shade = generateShade(rgb, factor);
    shades.push(rgbToHex(shade[0], shade[1], shade[2]));
  }

  return shades;
};

export const parseRgb = (rgbString: string): [number, number, number] => {
  const result = rgbString.match(/\d+/g);
  if (result && result.length === 3) {
    const [r, g, b] = result.map(Number);
    return [r, g, b];
  } else {
    throw new Error('Invalid RGB string');
  }
};

export const getQueryParams = (search?: ReadonlyURLSearchParams): string => {
  let query = '';
  if (search) {
    const queryParams = Object.fromEntries(search);
    Object.keys(queryParams).map((e) => {
      const param = `${e}=${queryParams[e]}`;

      if (query.length) {
        query += `&${param}`;
      } else {
        query += `?${param}`;
      }
    });
  }

  return query;
};

interface WithId {
  id: number;
}

export const arraysEqual = <T extends WithId>(
  arr1: T[],
  arr2: T[],
): boolean => {
  if (arr1.length !== arr2.length) {
    return false;
  }

  const sortById = (array: T[]): T[] =>
    array.slice().sort((a, b) => a.id - b.id);

  const sortedArr1 = sortById(arr1);
  const sortedArr2 = sortById(arr2);

  for (let i = 0; i < sortedArr1.length; i++) {
    if (sortedArr1[i].id !== sortedArr2[i].id) {
      return false;
    }
  }

  return true;
};

export const useTimezoneOnEpoch = (timestamp: number) => {
  const dayjs = require('dayjs');
  const utc = require('dayjs/plugin/utc');
  const timezone = require('dayjs/plugin/timezone');

  dayjs.extend(utc);
  dayjs.extend(timezone);

  const formattedTime = dayjs.unix(timestamp).tz(dayjs.tz.guess());

  return formattedTime;
};

export const hasPermissions = (
  userRole: ProviderRoleTypes | undefined,
  permissionKey: string,
  rolesConfig: RolesConfig | null,
): boolean => {
  if (userRole && rolesConfig && rolesConfig[permissionKey]) {
    const allowedRoles = Object.values(rolesConfig[permissionKey]);
    return allowedRoles.includes(userRole);
  }

  return false;
};

export const getProviderRoles = (role: ProviderRoleTypes) => {
  switch (role) {
    case ProviderRoleTypes.physician:
      return [ProviderRoleTypes.poc];
    case ProviderRoleTypes.substitute:
    case ProviderRoleTypes.poc:
    case ProviderRoleTypes.patient:
      return [ProviderRoleTypes.physician, ProviderRoleTypes.admin];
    default:
      return [ProviderRoleTypes.poc];
  }
};

// This function captures the width of the client area (visible content of the webpage)
// and determines whether the device is a mobile or tablet based on the width.
export function captureClientWidth(width = document.body.clientWidth) {
  const isMobile = width >= 0 && width <= 767;
  const isTablet = width >= 768 && width <= 1024;
  const isDesktop = width > 1024;

  return { width, isMobile, isTablet, isDesktop };
}

// This function captures the inner width of the window (entire viewport) and
// determines whether the device is a mobile, tablet, or desktop based on the width.

export function captureInnerWidth(
  width = typeof window !== 'undefined' ? window.innerWidth : 1024,
) {
  const isMobile = width >= 0 && width <= 767;
  const isTablet = width >= 768 && width <= 1024;
  const isDesktop = width > 1024;

  return { width, isTablet, isMobile, isDesktop };
}

export const getMaxSelectColumn = (isArchivedView: boolean) => {
  const { isMobile, isTablet } = captureInnerWidth();

  const maxColumns = {
    mobile: 4,
    tablet: 5,
    desktop: {
      PHYSICIAN: 7,
      POC: 6,
      PATIENT: isArchivedView ? 6 : 5,
    },
  };

  if (isMobile) {
    return {
      PHYSICIAN: maxColumns.mobile,
      POC: maxColumns.mobile,
      PATIENT: maxColumns.mobile,
    };
  }

  if (isTablet) {
    return {
      PHYSICIAN: maxColumns.tablet,
      POC: maxColumns.tablet,
      PATIENT: maxColumns.tablet,
    };
  }

  return maxColumns.desktop;
};

export const formatLastUpdatedTime = (
  lastUpdated: number | undefined,
  t: any,
) => {
  if (lastUpdated !== undefined) {
    if (lastUpdated === 0) {
      return t('updateNow');
    } else if (lastUpdated === 1) {
      return t('updated1MinAgo');
    } else if (lastUpdated >= 60) {
      const hours = Math.floor(lastUpdated / 60);
      const minutes = lastUpdated % 60;
      return `${t('updated')} ${hours} hr ${minutes} ${t('minsAgo')}`;
    } else {
      return `${t('updated')} ${lastUpdated} ${t('minsAgo')}`;
    }
  } else {
    return '';
  }
};

export const checkAccessTimeout = (
  daysOfWeek: number[],
  startTime: number | null,
  endTime: number | null,
  isSubstitute: boolean,
): boolean => {
  if (!isSubstitute) {
    return false;
  }

  if (startTime === null || endTime === null) {
    return true;
  }

  const currentDayNumber = dayjs().day();
  const currentDay = (currentDayNumber + 6) % 7; //mapping according to getDaysOfShiftInString

  const currentTime = dayjs();

  const isValidDay = daysOfWeek.includes(currentDay);

  const start = dayjs.unix(startTime);
  const end = dayjs.unix(endTime);

  const startTimeOfDay = start.format('HH:mm');
  const endTimeOfDay = end.format('HH:mm');
  const currentTimeOfDay = currentTime.format('HH:mm');

  let isWithinTimeRange = false;

  if (startTimeOfDay > endTimeOfDay) {
    isWithinTimeRange =
      currentTimeOfDay >= startTimeOfDay || currentTimeOfDay <= endTimeOfDay;
  } else {
    isWithinTimeRange =
      currentTimeOfDay >= startTimeOfDay && currentTimeOfDay <= endTimeOfDay;
  }

  return !(isValidDay && isWithinTimeRange);
};
