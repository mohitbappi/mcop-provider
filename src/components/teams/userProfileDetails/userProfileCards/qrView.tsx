import { QrViewProps } from '@/lib/models/qrView';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { download, refresh } from '../../../../../public/assets/images';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { DetailContainer } from '../detailContainer';
import { CircularProgress } from '@mui/material';
import AppColors from '@/lib/theme/appColors';

export const QrView = (props: QrViewProps) => {
  const { qrCodeUrl, onReGenerateQr, loading } = props || {};
  const t = useTranslations();
  const { isMobile } = useIsMobile();

  const renderGenerateButton = () => {
    return (
      <div
        className={`flex items-center ${loading ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
        onClick={loading ? () => {} : onReGenerateQr}
      >
        <Image
          src={refresh}
          alt='refresh'
        />
        {!isMobile && (
          <span className='font-exo2 text-base text-blue-100 font-medium ml-2'>
            {t('regenerate')}
          </span>
        )}
      </div>
    );
  };

  const renderDownloadButton = () => {
    return (
      <div
        className='flex items-center xs:ml-0 ml-4 xs:mt-4 cursor-pointer'
        onClick={() => {
          window.location.href = qrCodeUrl;
        }}
      >
        <Image
          src={download}
          alt='download'
        />
        {!isMobile && (
          <span className='font-exo2 text-base text-blue-100 font-medium ml-2'>
            {t('download')}
          </span>
        )}
      </div>
    );
  };

  const renderBody = () => {
    return (
      <div className='flex flex-col items-center xs:mt-2 mt-[184px] lg:w-[313px] md:w-[313px] sm:w-[313px]'>
        <span className='font-exo2 text-sm font-normal text-textPrimary-100/70 xs:mb-3 mb-10 w-[210px] text-center'>
          {t('havePatientScanQRCode')}
        </span>
        <div className='flex xs:flex-row flex-col items-center xs:mb-2'>
          {loading ? (
            <div className='xs:w-[113px] xs:h-[113px] w-[226px] h-[226px] flex justify-center items-center'>
              <CircularProgress sx={{ color: AppColors.blue }} />
            </div>
          ) : (
            <Image
              src={qrCodeUrl}
              alt='qrCodeKey'
              width={isMobile ? 113 : 226}
              height={isMobile ? 113 : 226}
            />
          )}
          <div className='flex xs:flex-col xs:justify-center xs:mt-0 mt-10 xs:ml-4'>
            {renderGenerateButton()}
            {renderDownloadButton()}
          </div>
        </div>
      </div>
    );
  };

  if (isMobile) {
    return (
      <DetailContainer
        className='mt-4'
        label={t('qrCode')}
        hasAccordion={isMobile}
      >
        {renderBody()}
      </DetailContainer>
    );
  }

  return renderBody();
};
