import { AnalyticsFilter } from '@/lib/models/analyticsStateModel';
import { AgeType, ReportingStatsType, PatientStatusType } from './enums';
import { ParsedPhysicians } from '@/lib/models/physiciansWithStatsModel';
import { Option } from '@/lib/models/customDropdown';

export const getPatientStatusOptions = (t: any) => [
  { id: PatientStatusType.recovering, label: t('recovering') },
  { id: PatientStatusType.recovered, label: t('recovered') },
  { id: PatientStatusType.all, label: t('all') },
];

export const getAgeOptions = (t: any) => [
  { id: AgeType.below20, label: t('below20') },
  { id: AgeType.twentyToThirty, label: t('20-30') },
  { id: AgeType.thirtyToForty, label: t('30-40') },
  { id: AgeType.fortyToFifty, label: t('40-50') },
  { id: AgeType.fiftyToSixty, label: t('50-60') },
  { id: AgeType.overSixty, label: t('over60') },
];

export const getPatientStatsOptions = (t: any) => [
  { id: ReportingStatsType.recovery, label: t('recovery') },
  { id: ReportingStatsType.pain, label: t('pain') },
  { id: ReportingStatsType.activity, label: t('activity') },
  { id: ReportingStatsType.medication, label: t('medication') },
  { id: ReportingStatsType.diet, label: t('diet') },
  { id: ReportingStatsType.sleep, label: t('sleep') },
];

export const getSurgeryType = (t: any) => {
  return [
    { id: 'TKR', label: t('tkr') },
    { id: 'THR', label: t('thr') },
    { id: 'ALL', label: t('all') },
  ];
};

export const getSurgeryLocation = (t: any, surgeryType: string) => {
  switch (surgeryType) {
    case 'TKR':
      return [
        { id: 'RIGHT', label: t('rightKnee') },
        { id: 'LEFT', label: t('leftKnee') },
      ];
    case 'THR':
      return [
        { id: 'RIGHT', label: t('rightHip') },
        { id: 'LEFT', label: t('leftHip') },
      ];
    case 'ALL':
      return [
        { id: 'RIGHT', label: t('rightHip') },
        { id: 'LEFT', label: t('leftHip') },
        { id: 'RIGHT', label: t('rightKnee') },
        { id: 'LEFT', label: t('leftKnee') },
      ];
    default:
      return [{ id: '1', label: t('pleaseSelectSurgeryType') }];
  }
};

export const filterCount = (filter: AnalyticsFilter) => {
  let count = 0;

  Object.values(filter).map((e) => {
    if (e?.length > 0) {
      count++;
    }
  });

  return count;
};

export const getFilterData = (filter: AnalyticsFilter) => {
  return {
    duration: filter.duration,
    patientStatus: filter.patientStatus?.[0]?.id as PatientStatusType,
    age: filter.age.map((e) => e.id as AgeType),
    gender: filter.gender.map((e) => e.id),
    surgeryType: filter.surgeryType.map((e) => e.id),
    surgeryLocation: filter.surgeryLocation.map((e) => e.id),
  };
};

export const getFirstWord = (str: string): string => {
  const strings: string[] = str?.split(' ');

  if (strings.length) {
    return strings[0];
  }

  return str;
};

export const checkHasWarning = (data: ParsedPhysicians): boolean => {
  const { activity, diet, pain, medication, recovery, sleep } = data || {};

  return !activity && !medication && !sleep && !diet && !recovery && !pain;
};

export const getCommonIds = (arr1: Option[], arr2: Option[]): boolean => {
  const extractAndSortIds = (array: any[]): number[] => {
    return array.map((obj) => obj.id).sort((a, b) => a - b);
  };

  const ids1 = extractAndSortIds(arr1);
  const ids2 = extractAndSortIds(arr2);

  const arraysAreEqual = (arr1: number[], arr2: number[]): boolean => {
    if (arr1.length !== arr2.length) return false;
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) return false;
    }
    return true;
  };

  const arraysAreDifferent = !arraysAreEqual(ids1, ids2);
  return arraysAreDifferent;
};

export const getDifferentIdsCount = (
  arr1: Option[],
  arr2: Option[],
): number => {
  const extractIds = (array: any[]): number[] => {
    return array.map((obj) => obj.id);
  };

  const ids1 = extractIds(arr1);
  const ids2 = extractIds(arr2);

  const countDifferentIds = (ids1: number[], ids2: number[]): number => {
    const set1 = new Set(ids1);
    const set2 = new Set(ids2);
    let differentCount = 0;

    const array1Set = Array.from(set1);
    const array2Set = Array.from(set2);

    for (const id of array1Set) {
      if (!set2.has(id)) {
        differentCount++;
      }
    }

    for (const id of array2Set) {
      if (!set1.has(id)) {
        differentCount++;
      }
    }

    return differentCount;
  };

  const differentIdCount = countDifferentIds(ids1, ids2);

  return differentIdCount;
};

export const mergeAndRemoveDuplicates = (
  arr1: Option[],
  arr2: Option[],
): Option[] => {
  const mergedArray = [...arr1, ...arr2];
  const uniqueArray = mergedArray.reduce((acc: Option[], current: Option) => {
    const x = acc.find((item) => item.id === current.id);
    if (!x) {
      return acc.concat([current]);
    } else {
      return acc;
    }
  }, []);
  return uniqueArray;
};

export const removeOptionsById = (
  options: Option[],
  optionsToRemove: Option[],
): Option[] => {
  const idsToRemove = optionsToRemove.map((option) => option.id);
  return options.filter((option) => !idsToRemove.includes(option.id));
};

export const rgbaToHex = (rgbaColor: string): string => {
  const match = rgbaColor.match(
    /^rgba\((\d+),\s*(\d+),\s*(\d+),\s*(\d*\.?\d+)\)$/,
  );
  if (match) {
    const [, r, g, b, a] = match.map(parseFloat);
    const componentToHex = (c: number): string => {
      const hex = c.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };

    const redHex = componentToHex(r);
    const greenHex = componentToHex(g);
    const blueHex = componentToHex(b);
    const alphaHex = componentToHex(Math.round(a * 255));
    return `#${redHex}${greenHex}${blueHex}${alphaHex}`;
  }

  return '';
};
