import { ProfileImageContainer } from '@/components/profileImageContainer';
import { NameCellProps } from '@/lib/models/nameCell';
import { getFirstName } from '@/utils/helpers';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';

const NameCell = ({
  title,
  subTitle,
  imgUrl,
  imageType = 'PROVIDER',
  profileContainerDecoration,
}: NameCellProps) => {
  const firstName = getFirstName(title);
  const { isMobile } = useIsMobile();
  return (
    <div className='flex space-x-5 xs:space-x-2 items-center max-w-[11rem]'>
      <div
        className={`flex h-10 w-10 xs:w-7 xs:h-7 rounded-lg ${profileContainerDecoration} `}
      >
        <ProfileImageContainer
          imageUrl={imgUrl ?? ''}
          name={firstName ?? ''}
          imageType={imageType}
          height={isMobile ? 28 : 40}
          width={isMobile ? 28 : 40}
          textSize='text-base'
          rounded='rounded-lg'
        />
      </div>
      <div className='flex flex-col'>
        <span className='font-exo2 text-lg xs:text-[12px] font-normal text-textPrimary-100 overflow-hidden text-ellipsis whitespace-nowrap max-w-[8rem] sm:max-w-[8rem] xs:max-w-[4rem] lg:max-w-[9rem]'>
          {title}
        </span>
        <span className='font-exo2 text-xs xs:text-[10px] font-normal text-textSecondary-100'>
          {subTitle}
        </span>
      </div>
    </div>
  );
};

export { NameCell };
