import Image from 'next/image';
import React, { useState } from 'react';
import ReactPlayer from 'react-player';
import { close } from '../../../public/assets/images';

interface VideoPlayerProps {
  url: string;
  title: string;
  onClose: () => void;
  playing: boolean;
}
const VideoPlayer = (props: VideoPlayerProps) => {
  const { url, title, onClose, playing } = props;
  const [showTitle, setShowTitle] = useState(false);

  return (
    <div
      className='relative pt-[50px]'
      onClick={(e) => e.stopPropagation()}
    >
      {showTitle && (
        <div className='absolute z-[1000] w-full p-4 bg-video-gradient flex justify-between items-center'>
          <span className='font-semibold text-base text-secondary-500'>
            {title}
          </span>
          <Image
            src={close}
            alt='close'
            className='cursor-pointer'
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
          />
        </div>
      )}
      <ReactPlayer
        className='react-player'
        url={url}
        controls={true}
        width='100%'
        height='100%'
        volume={1}
        playing={playing}
        onPause={() => setShowTitle(true)}
        onPlay={() => setShowTitle(false)}
      />
    </div>
  );
};

export default VideoPlayer;
