import React, { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import * as pdf from 'pdfjs-dist/build/pdf.worker.min.mjs';
import Image from 'next/image';
import { arrowLeft, arrowRight } from '../../../public/assets/images';
import { useIsMobile, useIsTablet } from '@/lib/appHooks/useIsMobile';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(pdf, import.meta.url).toString();

interface PdfViewerProps {
  url: string;
}

const PdfViewerNew: React.FC<PdfViewerProps> = ({ url }) => {
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState<number | undefined>(1);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  return (
    <div className='flex flex-col items-center gap-x-2'>
      <div className='flex items-center mt-4 bg-secondary-500 h-[60px] w-fit rounded-lg mb-1 px-4 py-[14px]'>
        <Image
          src={arrowLeft}
          alt='arrowLeft'
          className={`${pageNumber === 1 ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
          onClick={() =>
            setPageNumber((prevPageNumber) =>
              Math.max((prevPageNumber ?? 0) - 1, 1),
            )
          }
        />

        <span className='font-normal text-lg xs:text-[12px] mx-4 text-textPrimary-100'>
          Page
        </span>

        <input
          className='font-normal text-lg xs:text-[12px] rounded-lg border-solid border-borderColor max-w-12 h-8 text-center text-textPrimary-100 mr-2 outline-none'
          value={pageNumber}
          onChange={(e) => {
            if (e.target.value) {
              setPageNumber(Math.min(numPages ?? 0, parseInt(e.target.value)));
            } else {
              setPageNumber(undefined);
            }
          }}
        />
        <span className='text-textPrimary-100 mr-4 font-normal text-lg xs:text-[12px]'>
          of {numPages}
        </span>
        <Image
          src={arrowRight}
          alt='arrowRight'
          className={`${pageNumber === numPages ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
          onClick={() =>
            setPageNumber((prevPageNumber) =>
              Math.min((prevPageNumber ?? 1) + 1, numPages ?? 0),
            )
          }
        />
      </div>
      <Document
        file={url}
        onLoadSuccess={onDocumentLoadSuccess}
        className='border rounded shadow-lg'
      >
        <Page
          pageNumber={pageNumber}
          width={isMobile ? 375 : isTablet ? 768 : 932}
          className='flex flex-col text-center'
        />
      </Document>
    </div>
  );
};

export default PdfViewerNew;
