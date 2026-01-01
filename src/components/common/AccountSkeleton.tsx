import React from 'react';
import Skeleton from '@mui/material/Skeleton';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

const AccountSkeleton: React.FC = () => {
  return (
    <div className='flex flex-row mr-5 items-end'>
      <div className='flex flex-col text-gray-950 justify-center min-w-20 ml-4 mr-4 xs:hidden'>
        <Skeleton
          variant='text'
          width={120}
          height={28}
          className='text-lg font-normal text-right'
        />
        <Skeleton
          variant='text'
          width={150}
          height={20}
          className='text-xs text-gray-500'
        />
      </div>
      <Tooltip title='Settings'>
        <IconButton
          className='p-0'
          size='large'
          edge='end'
          color='inherit'
        >
          <Skeleton
            variant='circular'
            width={48}
            height={48}
          />
        </IconButton>
      </Tooltip>
    </div>
  );
};

export default AccountSkeleton;
