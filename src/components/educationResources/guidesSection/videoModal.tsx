import React, { forwardRef, useImperativeHandle, useState } from 'react';
import VideoPlayer from '@/components/videoPlayer';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { Modal } from '@mui/material';

export interface VideoModalProps {
  title: string;
  videoUrl: string;
}
export const videoModal = (
  { title, videoUrl }: VideoModalProps,
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);

  const handleModalVisibility = (val: boolean) => {
    setOpen(val);
  };

  useImperativeHandle(ref, () => ({
    onOpenModal() {
      handleModalVisibility(true);
    },
    onCloseModal() {
      handleModalVisibility(false);
    },
  }));

  return (
    <Modal
      open={open}
      onClose={() => handleModalVisibility(false)}
      className='flex items-center justify-center bg-textPrimary-100/70'
    >
      <div
        className={`flex flex-col h-[500px] w-[755px] rounded-lg overflow-hidden justify-between`}
      >
        <VideoPlayer
          url={videoUrl}
          title={title}
          onClose={() => {
            handleModalVisibility(false);
          }}
          playing={playing}
        />
      </div>
    </Modal>
  );
};

export const VideoModal = forwardRef(videoModal);
