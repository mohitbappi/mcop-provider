import Image from 'next/image';
import { useRef, useState } from 'react';
import { edit } from '../../../public/assets/images';
import { UploadPhotoProps } from '@/lib/models/uploadPhoto';
import { useDispatch } from 'react-redux';
import { onSetUploadFile } from '@/lib/redux/onboardingSlice/onboardingSlice';

export const UploadPhoto = (props: UploadPhotoProps) => {
  const { title, marginTop = 'mt-[107px]' } = props || {};
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadFile, setUploadFile] = useState('');
  const dispatch = useDispatch();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const objectUrl = URL.createObjectURL(file);
      dispatch(onSetUploadFile(file));
      setUploadFile(objectUrl);
    }
  };

  return (
    <>
      <div
        className={`${marginTop} rounded-full flex self-center items-center justify-center relative h-[168px] w-[168px] bg-textSecondary-200 border-solid border-[1px] border-borderColor/30 shadow-innerShadow`}
      >
        {uploadFile ? (
          <Image
            src={uploadFile}
            alt='imageUrl'
            style={{ objectFit: 'cover' }}
            width={168}
            height={168}
            className='absolute rounded-full'
          />
        ) : (
          <span className='font-exo2 font-normal text-base text-textPrimary-100/50 w-[90px] text-center'>
            {title}
          </span>
        )}
        <Image
          src={edit}
          alt='edit'
          className='cursor-pointer absolute bottom-2 right-0'
          onClick={() => fileInputRef.current?.click()}
        />
      </div>
      <input
        type='file'
        accept={'image/*'}
        onChange={handleFileChange}
        ref={fileInputRef}
        className='hidden'
      />
    </>
  );
};
