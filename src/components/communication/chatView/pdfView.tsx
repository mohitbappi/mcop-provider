import { PdfViewProps } from '@/lib/models/pdfView';
import Image from 'next/image';
import { download, pdf } from '../../../../public/assets/images';
import { getPdfMetadata } from '@/utils/helpers';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { PdfViewer } from '@/components/pdfViewer';
import { downloadFileFromS3, formatFileSize } from '@/utils/communicationUtils';

export const PdfView = (props: PdfViewProps) => {
  const { pdfName, pdfUrl } = props || {};
  const [pdfMetaData, setPdfMetaData] = useState({ pages: 0, size: 0 });
  const t = useTranslations();
  const pdfViewRef = useRef<ModalRefProps>();
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (pdfUrl) {
      getDownloadedFileFromS3();
    }
  }, [pdfUrl]);

  useEffect(() => {
    if (url) {

      getPdfMetadataUsingUrl();
    }
  }, [url]);

  const getPdfMetadataUsingUrl = async () => {
    const { pages, size } = await getPdfMetadata(url);

    setPdfMetaData({ pages, size });
  };

  const getDownloadedFileFromS3 = async () => {
    if (pdfUrl.includes('blob')) {
      setUrl(pdfUrl);
    } else {
      const res = await downloadFileFromS3(pdfUrl);

      setUrl(res);
    }
  };

  return (
    <>
      <div className='flex items-center'>
        <Image
          src={pdf}
          alt='pdf'
        />
        <div className='flex justify-between flex-1'>
          <div className='ml-2 flex flex-col'>
            <span className='font-exo2 font-normal text-base text-textPrimary-100'>
              {pdfName}
            </span>
            <span className='mt-1 font-exo2 font-normal text-base text-textPrimary-100'>
              {`${pdfMetaData.pages} ${t('pages')} • ${formatFileSize(pdfMetaData.size)} • ${t('pdf')}`}
            </span>
            <span
              className='mt-1 font-exo2 font-medium text-base text-blue-100 cursor-pointer'
              onClick={() => pdfViewRef.current?.onOpenModal()}
            >
              {t('openFile')}
            </span>
          </div>
          <div
            onClick={() => {
              window.open(url, '_blank');
            }}
            className='bg-white w-[84px] h-[38px] rounded-[4px] flex items-center justify-between px-1.5 cursor-pointer'
          >
            <span className='font-exo2 font-normal text-sm text-secondary-200'>
              {formatFileSize(pdfMetaData.size)}
            </span>
            <Image
              src={download}
              alt='download'
            />
          </div>
        </div>
      </div>
      <PdfViewer
        ref={pdfViewRef}
        fileUrl={url}
        pdfName={pdfName}
      />
    </>
  );
};
