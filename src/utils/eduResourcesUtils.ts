import { ResourceListingData } from '@/lib/models/eduResourceStateModel';
import { EduResourceTypes } from './enums';
import { Amplify } from 'aws-amplify';
import { AWS_CONFIG } from '@/aws-config';
import { uploadData } from 'aws-amplify/storage';
import dayjs from 'dayjs';

export const articleOptions = (t: any, isArchived: boolean = false) => [
  {
    label: t('edit'),
    value: 'edit',
  },
  {
    label: isArchived ? t('unarchive') : t('archive'),
    value: isArchived ? 'unarchive' : 'archive',
  },
  {
    label: t('delete'),
    value: 'delete',
    textColor: 'text-red-100',
  },
];

export const resourceArchive = (resourceType: EduResourceTypes, t: any) => {
  switch (resourceType) {
    case EduResourceTypes.guides:
      return {
        title: t('archivingGuide'),
        message: t('archivingGuideMessage'),
        note: t('archivingGuideNote'),
      };
    case EduResourceTypes.faqs:
      return {
        title: t('archivingFaq'),
        message: t('archivingFaqMessage'),
        note: t('archivingFaqNote'),
      };
    case EduResourceTypes.postOp:
    case EduResourceTypes.preOp:
    default:
      return {
        title: t('archivingArticle'),
        message: t('archivingArticleMessage'),
        note: t('archivingArticleNote'),
      };
  }
};

export const resourceDeletion = (resourceType: EduResourceTypes, t: any) => {
  switch (resourceType) {
    case EduResourceTypes.guides:
      return { title: t('deletingGuide'), message: t('deletingGuideMessage') };
    case EduResourceTypes.faqs:
      return { title: t('deletingFaq'), message: t('deletingFaqMessage') };
    case EduResourceTypes.postOp:
    case EduResourceTypes.preOp:
    default:
      return {
        title: t('deletingArticle'),
        message: t('deletingArticleMessage'),
      };
  }
};

export const getMyArticlesAndAllArticles = (
  userId = 0,
  listingData: ResourceListingData[],
) => {
  const myArticles: ResourceListingData[] = [];
  const allArticles: ResourceListingData[] = [];
  listingData.map((item) => {
    if (item.uploadedBy === userId && item.myArticle) {
      myArticles.push(item);
    } else {
      allArticles.push(item);
    }
  });

  return {
    myArticles,
    allArticles,
  };
};

export const uploadResourceFileOnS3 = async (
  file: File,
  type: EduResourceTypes,
): Promise<string> => {
  const fileNameWithoutExtension = file.name.substring(
    0,
    file.name.lastIndexOf('.'),
  );
  const extension = file.name.substring(file.name.lastIndexOf('.') + 1);
  const fileKey = `educational-contents/${type.toLowerCase()}/${fileNameWithoutExtension}_${(dayjs().valueOf() / 1000).toFixed(0)}.${extension}`;

  Amplify.configure({
    ...(AWS_CONFIG as any),
    Storage: {
      S3: {
        bucket: process.env.NEXT_PUBLIC_RESOURCE_S3_BUCKET ?? '',
        region: process.env.NEXT_PUBLIC_S3_REGION ?? '',
      },
    },
  });

  uploadData({
    path: fileKey,
    data: file,
  });

  return fileKey;
};

export const uploadThumbnailOnS3 = async (
  file: File,
  fileKey: string,
): Promise<string> => {
  Amplify.configure({
    ...(AWS_CONFIG as any),
    Storage: {
      S3: {
        bucket: process.env.NEXT_PUBLIC_RESOURCE_S3_BUCKET ?? '',
        region: process.env.NEXT_PUBLIC_S3_REGION ?? '',
      },
    },
  });

  uploadData({
    path: fileKey,
    data: file,
  });

  return fileKey;
};

export const getResourceUrl = (key: string) => {
  return `${process.env.NEXT_PUBLIC_MCPO_CONTENT_HOSTING}/${key}`;
};

export const formatDuration = (durationInSeconds: number) => {
  return (durationInSeconds / 60).toFixed(2);
};

export const emptyScreenData = (resourceType: EduResourceTypes, t: any) => {
  switch (resourceType) {
    case EduResourceTypes.guides:
      return {
        title: t('guidesLibrary'),
        content: t('guidesEmptyScreenContent'),
        button: t('addGuide')
      };
    case EduResourceTypes.faqs:
      return { title: t('faqLibrary'), content: t('faqEmptyScreenContent'), button: t('addFaq') };
    case EduResourceTypes.postOp:
      return {
        title: t('articlesLibrary'),
        content: t('postopEmptyScreenContent'),
        button: t('addPost')
      };
    case EduResourceTypes.preOp:
    default:
      return {
        title: t('articlesLibrary'),
        content: t('preopEmptyScreenContent'),
        button: t('addPost')
      };
  }
};
