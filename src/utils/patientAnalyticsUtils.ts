import { Schedule } from '@/lib/models/painSummary';
import { ITabsData } from '@/lib/models/tabs';

export const getSurgeryLocation = (
  surgeryType: string,
  surgeryLocation: string,
) => {
  let surgeryPart: string;

  switch (surgeryType) {
    case 'Total Knee Replacement':
      surgeryPart = 'Knee';
      break;
    case 'Total Hip Replacement':
      surgeryPart = 'Hip';
      break;
    default:
      surgeryPart = '';
      break;
  }

  const location = surgeryLocation.replace('Side', surgeryPart);
  return location;
};

export const tabData: Schedule = {
  am: [
    '00:00 AM',
    '01:00 AM',
    '02:00 AM',
    '03:00 AM',
    '04:00 AM',
    '05:00 AM',
    '06:00 AM',
    '07:00 AM',
    '08:00 AM',
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
  ],
  pm: [
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
    '06:00 PM',
    '07:00 PM',
    '08:00 PM',
    '09:00 PM',
    '10:00 PM',
    '11:00 PM',
  ],
};

export const tabsData: Array<ITabsData> = [
  {
    label: '12 am - 12 pm',
    value: 'am',
  },
  {
    label: '12 pm - 12 am',
    value: 'pm',
  },
];
