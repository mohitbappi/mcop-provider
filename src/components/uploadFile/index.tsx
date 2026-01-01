import Image from 'next/image';
import { useRef, useState } from 'react';
import {
  deleteIcon,
  pdfIcon,
  uploadFileIcon,
  vidIcon,
} from '../../../public/assets/images';
import { useDispatch } from 'react-redux';
import { useTranslations } from 'next-intl';
import { onSetUploadFile } from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { EduResourceTypes } from '@/utils/enums';
import { uploadResourceFileOnS3 } from '@/utils/eduResourcesUtils';

export interface UploadFileProps {
  title: string;
  fileType: string;
  type: EduResourceTypes;
  onUploadFile: (path: string, thumbnailUrl?: string) => void;
  errorMsg?: string;
  onSetError?: () => void;
}

export const UploadFile = (props: UploadFileProps) => {
  const t = useTranslations();
  const { title, fileType, errorMsg, type, onUploadFile, onSetError } =
    props || {};
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadFile, setUploadFile] = useState('');
  const [fileName, setFileName] = useState('');
  const dispatch = useDispatch();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      if (file.size > 10000000) {
        onSetError?.();
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      setUploadFile(objectUrl);
      setFileName(file.name);
      const path = await uploadResourceFileOnS3(file, type);
      dispatch(onSetUploadFile(path));
      onUploadFile(path);
    }
  };

  const handleDeleteFile = () => {
    dispatch(onSetUploadFile(null));
    setUploadFile('');
    setFileName('');
    onUploadFile('', '');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      <div
        className={`w-full h-[50px] flex items-center border-dashed border-[1px] ${!!errorMsg ? 'border-red-500' : uploadFile ? 'border-green-200' : 'border-blue-100/30'} rounded-md cursor-pointer`}
      >
        {uploadFile ? (
          <div className='flex pl-6 items-center justify-between w-full'>
            <div className='flex items-center'>
              <Image
                src={fileType === 'pdf' ? pdfIcon : vidIcon}
                alt={fileType}
                width={24}
                height={30}
              />
              <span className='font-exo2 font-normal text-base text-textPrimary-100/50 ml-[22px]'>
                {fileName}
              </span>
            </div>
            <Image
              src={deleteIcon}
              alt='deleteIcon'
              width={30}
              height={30}
              className='pr-[13px]'
              onClick={handleDeleteFile}
            />
          </div>
        ) : (
          <div
            className='flex pl-6 items-center'
            onClick={() => fileInputRef.current?.click()}
          >
            <Image
              src={uploadFileIcon}
              alt='uploadFileIcon'
              width={24}
              height={30}
            />
            <span className='font-exo2 font-normal text-base text-textPrimary-100/50 ml-[22px]'>
              {title}
            </span>
            <span className='font-exo2 font-normal text-base text-blue-100 pl-1'>
              {t('browse')}
            </span>
          </div>
        )}
      </div>
      {!!errorMsg && (
        <span className='mt-1 text-xs text-red-500 font-normal font-exo2'>
          {errorMsg}
        </span>
      )}
      {uploadFile ? (
        <div className='flex items-center justify-start p-[5px]'>
          <span className='font-exo2 text-textSecondary-100 font-normal text-sm'>
            {fileType === 'video' ? t('videoUploaded') : t('fileUploaded')}
          </span>
        </div>
      ) : (
        <div className='flex items-center justify-start p-[5px]'>
          <span className='font-exo2 text-textSecondary-100 font-normal text-sm'>
            {fileType === 'pdf'
              ? `${t('supportedFormats')}: ${t('pdf')}`
              : `${t('supportedFormats')}: ${t('mp4')}, ${t('mkv')}, 10mb ${t('maximumSize')}`}
          </span>
        </div>
      )}
      <input
        type='file'
        accept={fileType === 'pdf' ? '.pdf' : 'video/mp4,video/x-m4v,video/mov'}
        onChange={handleFileChange}
        ref={fileInputRef}
        className='hidden'
      />
    </>
  );
};
