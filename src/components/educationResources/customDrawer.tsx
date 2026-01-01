import React, {
  useEffect,
  forwardRef,
  useImperativeHandle,
  useRef,
} from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslations } from 'next-intl';
import { Loader } from '../loader';
import { setSelectedTags } from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { useDispatch } from 'react-redux';

type Anchor = 'right';

interface CustomDrawerProps {
  open: boolean;
  toggleDrawer: (anchor: Anchor, open: boolean) => void;
  setButtonActive: (isOpen: boolean) => void;
  selectedTags: string[];
  tags: string[];
  isLoading: boolean;
}

export const CustomDrawer = forwardRef<HTMLDivElement, CustomDrawerProps>(
  (
    { open, toggleDrawer, selectedTags, tags, setButtonActive, isLoading },
    ref,
  ) => {
    const t = useTranslations();
    const dispatch = useDispatch();
    const drawerRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => drawerRef.current!);

    const handleOnClose = () => {
      setButtonActive(false);
      toggleDrawer('right', false);
    };

    const handleTagClick = (tag: string) => {
      dispatch(setSelectedTags(tag));
    };

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          drawerRef.current &&
          !drawerRef.current.contains(event.target as Node)
        ) {
          handleOnClose();
        }
      };

      if (open) {
        document.addEventListener('mousedown', handleClickOutside);
      } else {
        document.removeEventListener('mousedown', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [open]);

    return (
      <Drawer
        anchor='right'
        open={open}
        onClose={handleOnClose}
        variant='persistent'
      >
        <Box
          className='p-0 w-[380px] h-full rounded-lg justify-between'
          ref={drawerRef}
        >
          <Box className='bg-header p-4 xs:p-6 rounded-t-lg flex justify-between items-center border-solid border-[1px] border-borderColor border-b-1 border-t-0 border-l-0 border-r-0'>
            <span className='font-exo2 text-lg'>{t('allTagsInArticles')}</span>
            <IconButton onClick={handleOnClose}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box className='pl-9 pt-6 justify-between bg-white'>
            {isLoading ? (
              <Loader showOverlay={false} />
            ) : (
              <Box className='flex flex-wrap'>
                {tags.map((tag) => (
                  <div
                    key={tag}
                    className='flex h-6 mr-6 mb-4'
                  >
                    <div
                      onClick={() => handleTagClick(tag)}
                      className={`w-auto h-6 px-4 rounded-full flex justify-center items-center border-solid border-[1px] flex-shrink-0 cursor-pointer ${
                        selectedTags.includes(tag)
                          ? 'bg-blue-100/10 text-blue-100'
                          : 'border-borderColor bg-textSecondary-100/10 text-textPrimary-100 '
                      }`}
                    >
                      <span className='font-exo2 text-xs whitespace-nowrap py-1 px-2'>
                        {tag}
                      </span>
                    </div>
                  </div>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Drawer>
    );
  },
);
