import { ImageViewProps } from '@/lib/models/imageView';
import Image from 'next/image';
import {
  crossBlack,
  download,
  downloadWhite,
  imagePlaceholder,
} from '../../../../public/assets/images';
import { useTranslations } from 'next-intl';
import { CircularProgressBar } from '@/components/circularProgressBar';
import { useEffect, useState } from 'react';
import { downloadFileFromS3 } from '@/utils/communicationUtils';
import { downloadFileProgress } from '@/utils/helpers';

export const ImageView = (props: ImageViewProps) => {
  const { imageUrl, isUpload = false, isMobile = false } = props || {};
  const t = useTranslations();
  const [isLocalFile, setIsLocalFile] = useState(false);
  const [url, setUrl] = useState('');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [imageLoading, setImageLoading] = useState(true);

  useEffect(() => {
    setIsLocalFile(imageUrl?.includes('blob'));
    getDownloadedFileFromS3();
  }, [imageUrl]);

  const getDownloadedFileFromS3 = async () => {
    if (imageUrl.includes('blob')) {
      setUrl(imageUrl);
    } else {
      const res = await downloadFileFromS3(imageUrl);
      setUrl(res);
    }
  };

  const onDownloadImage = async () => {
    try {
      await downloadFileProgress(url, (progress) => {
        setProgress(progress);
      });
    } catch (error) {
      setError(t('downloadFailed'));
    }
  };

  return (
    <div className='relative flex justify-center items-center'>
      {imageLoading && (
        <Image
          src={imagePlaceholder}
          alt='imagePlaceholder'
        />
      )}
      <Image
        src={url}
        alt=''
        className={`rounded-2xl ${!isLocalFile && progress < 100 && 'blur-[2px]'} ${imageLoading ? '' : isMobile ? 'w-full' : 'w-[506px]'} ${imageLoading ? '' : 'h-[220px]'}`}
        style={{
          objectFit: 'cover',
          display: imageLoading ? 'hidden' : 'block',
        }}
        width={imageLoading ? 0 : 506}
        height={imageLoading ? 0 : 220}
        onLoadCapture={() => setImageLoading(false)}
      />
      {!!error ? (
        <div className='absolute flex items-center justify-center flex-col'>
          <div
            className='flex items-center justify-center h-[33px] w-[78px] bg-secondary-100 rounded-[4px] cursor-pointer'
            onClick={() => {
              setProgress(0);
              setError('');
              setTimeout(onDownloadImage, 100);
            }}
          >
            <span className='font-normal font-exo2 text-secondary-200 text-sm'>
              {t('retry')}
            </span>
            <Image
              src={download}
              alt='download'
              className={`transform ${isUpload ? 'rotate-180' : 'rotate-0'}`}
            />
          </div>
          <span className='mt-2 font-bold font-exo2 text-red-500 text-sm'>
            {error}
          </span>
        </div>
      ) : isLocalFile || progress === 100 ? (
        <></>
      ) : (
        <div className='absolute flex flex-col items-center justify-center'>
          {progress > 0 ? (
            <>
              <div
                className='flex items-center justify-center cursor-pointer'
                onClick={() => setError(t('downloadCancelled'))}
              >
                <CircularProgressBar value={progress} />
                <div className='absolute rounded-full bg-white h-[26px] w-[26px] flex items-center justify-center'>
                  <Image
                    src={crossBlack}
                    alt='crossBlack'
                  />
                </div>
              </div>
              <span className='mt-2 font-bold font-exo2 text-white text-sm'>
                {`${Math.round(progress)}% ${t('complete')}`}
              </span>
            </>
          ) : (
            !imageLoading && (
              <div
                className={`flex flex-col items-center justify-center ${!imageLoading && 'cursor-pointer'}`}
                onClick={onDownloadImage}
              >
                <div className='border-white border-solid border-[2px] rounded-full h-[49px] w-[49px] flex items-center justify-center'>
                  <Image
                    src={downloadWhite}
                    alt='downloadWhite'
                    loading='lazy'
                  />
                </div>
                <span className='mt-1 font-bold font-exo2 text-white text-sm'>
                  {t('downloadPhoto')}
                </span>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};
