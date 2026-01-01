import { useTranslations } from 'next-intl';
import { DetailContainer } from '../detailContainer';
import Image from 'next/image';
import { copy, email, mobile, tick } from '../../../../../public/assets/images';
import {
  appendEllipses,
  copyToClipboard,
  openEmailClient,
  openPhoneClient,
} from '@/utils/helpers';
import { useState } from 'react';
import { useIsMobile } from '@/lib/appHooks/useIsMobile';
import { ContactCardProps } from '@/lib/models/contactCard';

export const ContactCard = (props: ContactCardProps) => {
  const { emailId, phoneNumber } = props || {};
  const t = useTranslations();
  const [copied, setCopied] = useState(false);
  const { isMobile } = useIsMobile();

  const getView = (
    label: string,
    value: string,
    icon: string,
    onClick: () => void,
  ) => {
    return (
      <div
        className={`flex flex-col pl-8 xs:pl-0 py-4 lg:w-1/2 md:w-1/2 sm:w-1/2`}
      >
        <div className='flex items-center'>
          <span className='font-exo2 text-sm font-normal text-textSecondary-100 xs:mr-5 mr-2'>
            {label}
          </span>
          <Image
            onClick={onClick}
            src={icon}
            alt='copy'
            className='cursor-pointer'
          />
        </div>
        {!isMobile && (
          <span className='mt-1.5 font-exo2 text-sm font-normal text-textPrimary-100'>
            {appendEllipses(value ?? '', 20) ?? '-'}
          </span>
        )}
      </div>
    );
  };

  const copyClipboard = async () => {
    const isCopied = await copyToClipboard(phoneNumber);
    setCopied(isCopied);

    setTimeout(() => {
      setCopied(false);
    }, 3000);
  };

  return (
    <DetailContainer
      className='mt-4'
      label={t('contactInfo')}
      hasAccordion={isMobile}
    >
      <div className='flex justify-between xs:px-11'>
        {getView(
          t('mobile'),
          phoneNumber,
          isMobile ? mobile : copied ? tick : copy,
          isMobile ? () => openPhoneClient(phoneNumber) : copyClipboard,
        )}
        <div className='w-[1px] h-full bg-borderColor' />
        {getView(
          t('email'),
          emailId,
          email,
          () => openEmailClient(emailId),
        )}
      </div>
    </DetailContainer>
  );
};
