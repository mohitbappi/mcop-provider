import { Button } from '@/components/button';
import { EndChatProps } from '@/lib/models/endChat';
import { useTranslations } from 'next-intl';

export const EndChat = (props: EndChatProps) => {
  const { onTapNo, onTapYes } = props || {};
  const t = useTranslations();

  return (
    <div className='flex flex-col justify-center items-center self-center mb-10'>
      <div className='w-[696px] xs:w-full h-[1px] bg-borderColor' />
      <span className='mt-4 font-exo2 font-normal text-base text-textPrimary-100'>
        {t('areYouSureAboutEnding')}
      </span>
      <div className='mt-4 flex items-center'>
        <Button
          label={t('no')}
          onClick={onTapNo}
          variant='outlined'
          className='hover:border-textPrimary-100 border-textPrimary-100 text-textPrimary-100 h-11'
        />
        <div className='ml-3' />
        <Button
          label={t('yes')}
          onClick={onTapYes}
          variant='outlined'
          className='hover:border-red-300 border-red-300 text-red-300 h-11'
        />
      </div>
    </div>
  );
};
