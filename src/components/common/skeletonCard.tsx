export const SkeletonCard = () => {
  return (
    <div className='relative p-4 bg-white border border-solid border-borderColor rounded-2xl animate-pulse'>
      <div className='absolute top-4 right-4 flex space-x-4'>
        <div className='h-6 w-6 bg-gray-300 rounded-2xl'></div>
        <div className='h-6 w-6 bg-gray-300 rounded-2xl'></div>
      </div>
      <div className='flex w-full space-x-6'>
        <div className='flex flex-col'>
          <div className='h-36 bg-gray-300 rounded-2xl'></div>
        </div>
        <div className='flex flex-col space-y-6 w-full'>
          <div className='flex flex-col space-y-3'>
            <div className='h-6 w-32 bg-gray-300 rounded'></div>
            <div className='h-4 w-24 bg-gray-300 rounded'></div>
          </div>
          <div className='flex w-full space-x-6'>
            <div className='flex flex-col space-y-3'>
              <div className='h-4 w-24 bg-gray-300 rounded'></div>
              <div className='h-4 w-32 bg-gray-300 rounded'></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
