import { bellIcon } from '../../public/assets/images';
import { captureInnerWidth } from '@/utils/helpers';

export const AgeGroup = { min: 0, max: 120 };
export const PODRange = { min: 0, max: 60 };

export const DRAWER_WIDTH = 300;

export const HEADER_MENU_OPTIONS: { label: string; icon: string }[] = [
  { label: 'Notifications', icon: bellIcon },
];

export const SIDE_BAR_MENU_OPTIONS = [
  {
    label: 'Team Management',
    icon: '/assets/images/teams.svg',
    icon_sel: '/assets/images/teams_sel.svg',
    path: '/teams',
    permissionKey: 'teamsManagementSB',
  },
  {
    label: 'Surgery Schedules',
    icon: '/assets/images/schedule.svg',
    icon_sel: '/assets/images/schedule_sel.svg',
    path: '/surgery-schedules',
    permissionKey: 'surgerySchedulesSB',
  },
  {
    label: 'Communication',
    icon: '/assets/images/chat.svg',
    icon_sel: '/assets/images/chat_sel.svg',
    path: '/communication',
    permissionKey: 'communicationSB',
  },
  {
    label: 'Analytics',
    icon: '/assets/images/analytics.svg',
    icon_sel: '/assets/images/analytics_sel.svg',
    path: '/analytics',
    permissionKey: 'analyticsSB',
  },
  {
    label: 'Educational Resources',
    icon: '/assets/images/educationResources.svg',
    icon_sel: '/assets/images/educationResources_sel.svg',
    path: '/education-resources',
    permissionKey: 'educationResourcesSB',
  },
  {
    label: 'Roles & Permissions',
    icon: '/assets/images/rolesNPerm.svg',
    icon_sel: '/assets/images/rolesNPerm_sel.svg',
    path: '/roles-permissions',
    permissionKey: 'roleAndPermissionsSB',
  },
];

export const BASIC_DATE_FORMAT = 'YYYY-MM-DD';
export const DATE_FORMAT = 'MMM DD, YYYY';
export const DATE_FORMAT_WITHOUT_YEAR = 'MMM DD';
export const DATE_FORMAT_DDMMMYYYY = 'DD MMM, YYYY';
export const EMAIL_REGEX = /[A-Za-z0-9\._%+\-]+@[A-Za-z0-9\.\-]+\.[A-Za-z]{2,}/;
export const EMAIL_USERNAME_REGEX =
  /^(?:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|[a-zA-Z0-9._-]{3,50})$/;
export const DUMMY_CLINIC_ID = 1;
export const GRAPH_COLORS = [
  '#DA70D6',
  '#4169E1',
  '#DC143C',
  '#50C878',
  '#008080',
  '#800020',
  '#0F52BA',
  '#FF7F50',
  '#228B22',
  '#E6E6FA',
  '#000080',
  '#800000',
  '#40E0D0',
  '#E0115F',
  '#808000',
  '#4B0082',
  '#FA8072',
  '#00FFFF',
  '#DDA0DD',
  '#191970',
  '#FF007F',
  '#CD7F32',
  '#87CEEB',
  '#FF4545',
  '#8A9A5B',
  '#EE82EE',
  '#B87333',
  '#CCCCFF',
  '#E0B0FF',
  '#708090',
  '#FFE5B4',
  '#98FF98',
  '#4682B4',
  '#F28500',
  '#01796F',
  '#C8A2C8',
  '#C04000',
  '#00FFFF',
  '#FFBF00',
  '#CB4154',
  '#C0C0C0',
  '#FFDB58',
  '#FF7518',
  '#8BA8B7',
  '#F2BDCD',
  '#6495ED',
  '#6B8E23',
  '#FF00FF',
  '#B7410E',
  '#FFF44F',
];

export const DEFAULT_ARTICLE_TAGS = [
  'Pain',
  'Sleep',
  'Diet',
  'Activity',
  'Medication',
];

export const TIME_FORMAT = 'hh:mm A';

export const TIME_FORMAT_S = 'hh:mm a';

export const ROLES_PERMISSION_DATA = [
  {
    role: 'Admin',
    permissions: [
      'Create, modify, and delete accounts.',
      'Assign roles and permissions to users.',
      'View and manage logs.',
      'Access all functionalities and data within the dashboard.',
    ],
  },
  {
    role: 'Physicians & Substitutes',
    permissions: [
      'View all patients data and update records of their own patients.',
      'View schedules and appointments.',
      'Communicate with patients via chat.',
    ],
  },
  {
    role: 'POCs',
    permissions: [
      'View patients data and update records of the patients assigned to them.',
      'View patients data of all patients assigned to their reporting physicians.',
      'Communicate with patients via chat.',
    ],
  },
  {
    role: 'Front desk assistants',
    permissions: [
      'Add patients.',
      "View pending patient's listings.",
      "Edit pending patient's profiles.",
    ],
  },
  {
    role: 'Insurance Co-ordinators',
    permissions: ["View patient's contact information."],
  },
];

export const SERVER_ERROR_CODES = [
  'DUPLICATE_RECORD',
  'EMAIL_ALREADY_USED',
  'PHONE_NUMBER_ALREADY_USED',
  'SECONDARY_EMAIL_ALREADY_USED',
  'SECONDARY_PHONE_ALREADY_USED',
];

export const DEFAULT_THUMBNAIL =
  'educational-contents/guide/default_thumbnail.png';

export const DEFAULT_CLINIC_NAME = 'HonorHealth';
export const INPUT_WIDTH = 'w-[290px]';
export const MIN_INPUT_WIDTH = 'w-[290px]';
export const SURGERY_SCHEDULES_SNOOZE_TIME = 15 * 60 * 1000; //15 mins
