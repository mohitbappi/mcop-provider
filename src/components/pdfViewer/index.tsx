import { forwardRef } from 'react';
import { PdfViewerProps } from '@/lib/models/pdfViewer';
import { ModalComponent } from '../modal';
import { ModalRefProps } from '@/lib/models/modalComponent';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';

const pdfViewer = (
  props: PdfViewerProps,
  ref: React.Ref<ModalRefProps | undefined>,
) => {
  const { fileUrl, pdfName } = props || {};
  const { isMobile } = useIsMobile();

  return (
    <ModalComponent
      title={pdfName}
      ref={ref}
      width='lg:w-[1380px]'
      height={'lg:h-fit'}
    >
      <iframe
        src={fileUrl}
        width={isMobile ? '100%' : 1300}
        height={isMobile ? 800 : 700}
      />
    </ModalComponent>
  );
};

export const PdfViewer = forwardRef(pdfViewer);
