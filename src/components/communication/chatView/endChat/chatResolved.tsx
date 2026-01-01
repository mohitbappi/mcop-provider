import Image from 'next/image';
import { tickCircleOutline } from '../../../../../public/assets/images';
import { useTranslations } from 'next-intl';
import { ChatResolvedProps } from '@/lib/models/chatResolved';
import { getDateFormattedFromString } from '@/utils/helpers';
import { DATE_FORMAT } from '@/utils/constants';

export const ChatResolved = (props: ChatResolvedProps) => {
  const { date, resolvedByName } = props || {};
  const t = useTranslations();

  return (
    <div className='flex justify-center items-center self-center mb-10 bg-chat-resolve-gradient px-4 py-2 rounded-[5px] w-fit'>
      <Image
        src={tickCircleOutline}
        alt='tickCircleOutline'
      />
      <span className='ml-4 font-exo2 font-normal text-sm text-textPrimary-100'>
        {`${t('previousChatRequestResolved')} ${resolvedByName} ${t('on')} ${getDateFormattedFromString(date, DATE_FORMAT)}`}
      </span>
    </div>
  );
};
