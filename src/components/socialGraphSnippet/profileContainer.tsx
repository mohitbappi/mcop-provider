'use client';

import { ProfileContainerProps } from '@/lib/models/socialGraphSnippet';
import Image from 'next/image';
import { profileIcon } from '../../../public/assets/images';
import { useState, useEffect, useMemo, FC } from 'react';
import { fetchS3Image } from '@/utils/helpers';

export const ProfileContainer: FC<ProfileContainerProps> = ({
  snippetItem,
}) => {
  const [{ imageLoading, imageError, image }, setImageState] = useState({
    imageLoading: true,
    imageError: false,
    image: '',
  });

  const applyImage = async (imgKey: string) => {
    try {
      const imageUrl = await fetchS3Image(
        imgKey,
        snippetItem?.profileImage?.imageType ?? 'default',
      );
      if (imageUrl) {
        setImageState((prevState) => ({
          ...prevState,
          image: imageUrl,
          imageError: false,
        }));
      }
    } catch (e) {
      setImageState((prevState) => ({ ...prevState, imageError: true }));
    }
  };

  useEffect(() => {
    if (snippetItem?.profileImage?.imageUrl) {
      applyImage(snippetItem.profileImage.imageUrl);
    }
  }, [snippetItem?.profileImage?.imageUrl]);

  const handleImageError = () => {
    setImageState((prevState) => ({ ...prevState, imageError: true }));
  };

  const handleImageLoading = () => {
    setImageState((prevState) => ({
      ...prevState,
      imageLoading: false,
      imageError: false,
    }));
  };

  const isSmallSize = snippetItem?.size === 'sm';
  const activeSize = snippetItem?.isActive ? 58 : 50;

  const imageSize = useMemo(() => {
    if (imageLoading || imageError) {
      return isSmallSize ? 26 : 36;
    }
    return isSmallSize ? 40 : activeSize;
  }, [imageLoading, imageError, isSmallSize, activeSize]);

  return (
    <div
      className={`flex relative rounded-full justify-center items-center ${
        snippetItem?.isActive
          ? 'h-[64px] w-[64px] bg-gradient-to-br from-blue-100 to-white'
          : 'mt-[6px] h-[54px] w-[54px] bg-transparent'
      }`}
    >
      <div
        className={`z-0 absolute flex rounded-full justify-between items-center bg-white ${
          snippetItem?.isActive ? 'w-[60px] h-[60px]' : ''
        }`}
      />
      <div
        className={`z-10 flex items-center justify-center bg-profile-gradient rounded-full ${
          snippetItem?.isActive
            ? 'h-[58px] w-[58px]'
            : isSmallSize
              ? 'h-10 w-10'
              : 'h-[50px] w-[50px]'
        }`}
      >
        <Image
          className='rounded-full'
          height={imageSize}
          width={imageSize}
          src={imageLoading || imageError ? profileIcon : image}
          alt=''
          style={{ objectFit: 'cover' }}
          onError={handleImageError}
          onLoad={handleImageLoading}
        />
      </div>
    </div>
  );
};
