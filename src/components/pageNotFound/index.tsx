import Image from 'next/image';
import { pageNotFound, pageNotFoundBg } from '../../../public/assets/images';
import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';
import { useTranslations } from 'next-intl';

export const PageNotFoundView = () => {
  const t = useTranslations();
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();

  return (
    <div className='flex h-screen w-screen relative'>
      {!isMobile && !isTablet && (
        <Image
          src={pageNotFoundBg}
          alt='pageNotFoundBg'
          className='h-screen w-screen'
          priority
        />
      )}
      <div className='flex absolute flex-col h-screen w-screen items-center justify-center'>
        <Image
          src={pageNotFound}
          alt='pageNotFound'
          height={300}
          width={336}
        />
        <span className='mt-[80px] font-semibold text-textPrimary-100 mx:text-[48px]'>
          {t('pageNotFound')}
        </span>
        <span className='mt-6 font-normal text-textSecondary-100 text-2xl text-center'>
          {t('oopsItSeemsLikePageDoesnotExists')}
        </span>
        <span className='mt-8 font-normal text-textSecondary-100 text-2xl text-center'>
          {t('hereAreFewThingsYouCanTry')}
        </span>
        <ul className='mt-[1px] space-y-0 font-normal text-textPrimary-100/80 text-2xl text-center list-disc list-inside'>
          <li>{t('checkTheUrlForAnyTyposAndTryAgain')}</li>
          <li>{t('goBackToHomePageAndNavigateFromThere')}</li>
        </ul>
      </div>
    </div>
  );
};