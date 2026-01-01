import AppColors from '@/lib/theme/appColors';
import { CircularProgress, Modal } from '@mui/material';

interface LoaderProps {
  showOverlay?: boolean;
}

export const Loader = (props: LoaderProps) => {
  const { showOverlay = true } = props || {};

  if (showOverlay) {
    return (
      <Modal
        open={true}
        className='flex items-center justify-center bg-black/50'
      >
        <CircularProgress sx={{ color: AppColors.white }} />
      </Modal>
    );
  }

  return (
    <div className='flex h-screen w-full items-center justify-center'>
      <CircularProgress sx={{ color: AppColors.blue }} />
    </div>
  );
};
