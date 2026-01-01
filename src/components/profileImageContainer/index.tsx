import { ProfileImageContainerProps } from '@/lib/models/profileImageContainer';
import { getUsernameColor } from '@/utils/getUsernameColor';
import { fetchS3Image, getFirstLettersOfEachWord } from '@/utils/helpers';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export const ProfileImageContainer = (props: ProfileImageContainerProps) => {
  const {
    height = 150,
    width = 150,
    imageUrl,
    localImageUrl,
    textSize = 'text-[40px]',
    rounded = 'rounded-2xl',
    name,
    imageType = 'PROVIDER',
    textColor = 'text-white',
    onClick,
    imageAlreadyFetchedFromS3 = false,
    profileDecoration,
  } = props || {};
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [image, setImage] = useState<string>('');

  const applyImage = async (imgKey: string) => {
    try {
      const imageUrl = await fetchS3Image(imgKey, imageType);
      if (imageUrl) {
        setImage(imageUrl);
      }
    } catch (e) {
    } finally {
      setImageError(false);
    }
  };

  useEffect(() => {
    if (imageUrl) {
      if (imageAlreadyFetchedFromS3) {
        setImage(imageUrl);
        return;
      }

      applyImage(imageUrl);
    }
  }, [imageUrl]);

  const bgColor = getUsernameColor(name);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleImageLoading = () => {
    setImageLoading(false);
    setImageError(false);
  };

  if (!!localImageUrl) {
    return (
      <Image
        src={localImageUrl ?? ''}
        alt=''
        width={width}
        height={height}
        style={{
          display: 'block',
          objectFit: 'cover',
        }}
        className={`${rounded} ${profileDecoration}`}
      />
    );
  }

  return (
    <div
      className={`${rounded} ${profileDecoration}`}
      style={{ height, width }}
      onClick={onClick}
    >
      {(imageLoading || imageError) && (
        <div
          style={{ backgroundColor: bgColor, height, width }}
          className={`${rounded} flex items-center justify-center`}
        >
          <span
            className={`font-exo2 font-bold uppercase ${textSize} ${textColor}`}
          >
            {getFirstLettersOfEachWord(name)}
          </span>
        </div>
      )}
      {image && (
        <Image
          src={image}
          alt=''
          width={imageLoading || imageError ? 0 : width}
          height={imageLoading || imageError ? 0 : height}
          style={{
            display: imageLoading || imageError ? 'hidden' : 'block',
            objectFit: 'cover',
          }}
          className={`${rounded}`}
          onError={handleImageError}
          onLoad={handleImageLoading}
        />
      )}
    </div>
  );
};
