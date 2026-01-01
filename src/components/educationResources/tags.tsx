import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { Button } from '../button';
import { tagsIcon, tagsActive } from '../../../public/assets/images';
import { CustomDrawer } from './customDrawer';
import { useDispatch, useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { EduResourceStateModel } from '@/lib/models/eduResourceStateModel';
import { onFetchTags } from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';

interface TagsProps {
  toggleDrawer?: (anchor: 'right', open: boolean) => void;
  setDrawerOpen?: any;
}

const Tags: React.FC<TagsProps> = () => {
  const dispatch = useDispatch();
  const drawerRef = useRef<HTMLDivElement>(null);

  const [buttonActive, setButtonActive] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { isMobile } = useIsMobile();

  const { tags, tagsLoading, selectedTags } = useSelector<
    StoreType,
    EduResourceStateModel
  >((state) => state.eduResourcesReducer);

  const toggleDrawer = (anchor: 'right', open: boolean) => {
    setDrawerOpen(open);
  };

  const handleOnClick = () => {
    toggleDrawer('right', true);
    setButtonActive(true);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      drawerRef.current &&
      !drawerRef.current.contains(event.target as Node)
    ) {
      toggleDrawer('right', false);
      setButtonActive(false);
    }
  };

  useEffect(() => {
    if (drawerOpen) {
      dispatch(
        onFetchTags({
          offset: 0,
          limit: 100,
        }),
      );
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [drawerOpen]);

  return (
    <div>
      <Button
        label={isMobile ? '' : 'Tags'}
        variant='outlined'
        onClick={() => handleOnClick()}
        data-state={buttonActive || selectedTags.length > 0 ? 'active' : ''}
        className={`py-4 px-4 xs:px-2 xs:py-2 rounded-lg`}
        startIcon={
          <div className='relative flex ml-[10px]'>
            <Image
              src={
                buttonActive || selectedTags.length > 0 ? tagsActive : tagsIcon
              }
              alt='tags'
            />
            {selectedTags.length > 0 && (
              <span
                className={`absolute -top-2 -right-2
                              font-exo2 text-xs font-bold text-blue-100
                              h-4 w-4 rounded-full bg-white`}
              >
                {selectedTags.length}
              </span>
            )}
          </div>
        }
      />
      {
        <CustomDrawer
          ref={drawerRef}
          open={drawerOpen}
          setButtonActive={setButtonActive}
          toggleDrawer={toggleDrawer}
          selectedTags={selectedTags}
          tags={tags}
          isLoading={tagsLoading}
        />
      }
    </div>
  );
};

export default Tags;
