import { Button } from '@/components/button';
import Image from 'next/image';
import { goBackIcon } from '../../../public/assets/images';
import { useTranslations } from 'next-intl';
import { CommonHeaderProps } from '@/lib/models/commonHeader';

export const CommonHeader = (props: CommonHeaderProps) => {
  const t = useTranslations();
  const {
    title,
    hasBack = false,
    onBackClick,
    paddingHorizontal = 'px-[45px]',
    titleFont = 'text-2xl font-bold',
    height = 'h-[82px]',
    rightComponent = <div />,
    postTitleComponent = <div />,
  } = props || {};

  return (
    <>
      <div
        className={`flex justify-between items-center ${height} xs:hidden w-full bg-white border-solid border-borderColor border-t-0 border-l-0 border-r-0 border-b-[1px] shadow-headerShadow ${paddingHorizontal}`}
      >
        {hasBack ? (
          <div className='flex items-center'>
            <Button
              label={t('back')}
              variant='text'
              className='h-6'
              startIcon={
                <Image
                  alt=''
                  src={goBackIcon}
                />
              }
              onClick={() => onBackClick?.()}
            />
          </div>
        ) : (
          ''
        )}
        <div className='flex items-center'>
          <span
            className={`font-exo2 ${titleFont} justify-self-center text-textPrimary-100`}
          >
            {title}
          </span>
          {postTitleComponent}
        </div>
        {rightComponent}
      </div>
      {hasBack ? (
        <div className='flex items-center mt-4 ml-4 sm:hidden'>
          <Button
            label={t('back')}
            variant='text'
            className='h-6'
            startIcon={
              <Image
                alt=''
                src={goBackIcon}
              />
            }
            onClick={() => onBackClick?.()}
          />
        </div>
      ) : (
        ''
      )}
      <span
        className={`font-exo2 ${titleFont} justify-self-center text-textPrimary-100 xs:fixed xs:top-4 xs:left-12 xs:z-40 xs:text-base xs:font-semibold sm:hidden`}
      >
        {title}
      </span>
    </>
  );
};
