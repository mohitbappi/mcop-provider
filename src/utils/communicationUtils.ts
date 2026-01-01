import { ProfileState } from './enums';
import { Message } from '@/lib/models/communicationStateModel';
import { attach, gallery } from '../../public/assets/images';
import { uploadData, getUrl } from 'aws-amplify/storage';
import { Amplify } from 'aws-amplify';
import { AWS_CONFIG } from '@/aws-config';

export const filterOptions = (t: any) => [
  {
    label: t('all'),
    value: ProfileState.all.toString(),
  },
  {
    label: t('active'),
    value: ProfileState.active.toString(),
  },
  {
    label: t('archived'),
    value: ProfileState.archived.toString(),
  },
];

export const getGroupMessagesByDate = (messages: Message[]) => {
  const groups: { date: string; messages: Message[] }[] = [];

  messages.forEach((message) => {
    const messageDate = new Date(message.timestamp * 1000).toLocaleDateString(
      'en-US',
      {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      },
    );
    const lastGroup = groups[groups.length - 1];

    if (lastGroup && lastGroup.date === messageDate) {
      lastGroup.messages.push(message);
    } else {
      groups.push({ date: messageDate, messages: [message] });
    }
  });

  return groups;
};

export const getPainReportingLabel = (value: number, t: any): string => {
  if (value >= 0 && value <= 33) {
    return t('low');
  } else if (value > 33 && value <= 66) {
    return t('moderate');
  }
  return t('severe');
};

export const getPainDotColor = (value: number): string => {
  if (value >= 0 && value <= 33) {
    return 'bg-green-100';
  } else if (value > 33 && value <= 66) {
    return 'bg-yellow-100';
  }
  return 'bg-red-200';
};

export const addButtonOptions = (t: any) => [
  {
    label: t('uploadPhoto'),
    value: 'uploadPhoto',
    icon: gallery,
  },
  {
    label: t('attachDocument'),
    value: 'attachDocument',
    icon: attach,
  },
];

export const chatActionButtons = (t: any, isChatEnable: boolean, canEndChat: boolean) =>
  isChatEnable && canEndChat
    ? [
        {
          label: t('endChat'),
          value: 'endChat',
        },
      ]
    : [];

export const getPatientFormattedName = (name: string) => {
  const names = name.split(' ');

  if (names.length <= 1) {
    return name;
  }

  return `${names?.[0]} ${names?.[1].substring(0, 1)?.toUpperCase()}'s`;
};

export const getFileUploadKey = (
  fileName: string,
  userId: number,
  fileType: string,
) => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  const formattedDateTime = `${year}_${month}_${day}_${hours}_${minutes}_${seconds}`;

  const fileNameWithoutExtension = fileName.substring(
    0,
    fileName.lastIndexOf('.'),
  );
  const extension = fileName.substring(fileName.lastIndexOf('.') + 1);

  return `public/contents/uploads/${userId}/${fileType}/${fileNameWithoutExtension}_${formattedDateTime}.${extension}`;
};

export const uploadFileOnS3 = (fileKey: string, file: File) => {
  Amplify.configure({
    ...(AWS_CONFIG as any),
    Storage: {
      S3: {
        bucket: process.env.NEXT_PUBLIC_PATIENT_S3_BUCKET ?? '',
        region: process.env.NEXT_PUBLIC_S3_REGION ?? '',
      },
    },
  });

  const result = uploadData({
    path: fileKey,
    data: file,
  });

  return result;
};

export const downloadFileFromS3 = async (fileKey: string): Promise<string> => {
  if (!fileKey) {
    return '';
  }

  Amplify.configure({
    ...(AWS_CONFIG as any),
    Storage: {
      S3: {
        bucket: process.env.NEXT_PUBLIC_PATIENT_S3_BUCKET ?? '',
        region: process.env.NEXT_PUBLIC_S3_REGION ?? '',
      },
    },
  });

  try {
    const imageUrlResult = await getUrl({
      key: fileKey.replace('public/', ''),
      options: { validateObjectExistence: true },
    });

    return imageUrlResult.url.toString();
  } catch (err) {
    return '';
  }
};

export const formatFileSize = (sizeInKB: number) => {
  sizeInKB = sizeInKB / 1024;
  if (sizeInKB >= 1024) {
    const sizeInMB = sizeInKB / 1024;
    return `${sizeInMB.toFixed()} MB`;
  }
  return `${sizeInKB.toFixed()} KB`;
};
