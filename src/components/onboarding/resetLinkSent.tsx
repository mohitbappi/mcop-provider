import { ResetLinkSentProps } from '@/lib/models/resetLinkSent';
import { forgotProviderPassword } from '@/utils/resetPasswordUtils';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

export const ResetLinkSent = (props: ResetLinkSentProps) => {
  const { email } = props || {};
  const t = useTranslations();
  const [seconds, setSeconds] = useState(60);
  const [requestAgainCount, setRequestAgainCount] = useState(0);

  useEffect(() => {
    let interval = null;

    interval = setInterval(() => {
      setSeconds((seconds) => seconds - 1);
    }, 1000);
    if (seconds === 0) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [seconds]);

  const onRequestAgain = () => {
    forgotProviderPassword(email);
    setRequestAgainCount((count) => count + 1);
    if (requestAgainCount === 0) {
      setSeconds(120);
    } else {
      setSeconds(300);
    }
  };

  return (
    <div className='mt-[35px] flex flex-col items-center'>
      <span className='font-exo2 font-normal text-[24px] text-textPrimary-100 text-center w-[554px] break-words'>
        {t('weHaveSentEmail')}
        <span className='font-bold'>{` ${email} `}</span>
        {t('ifMatchesOurRecords')}
      </span>
      <span className='mt-[35px] font-normal text-2xl font-exo2 text-textSecondary-100 mb-20'>
        {seconds === 0 ? t('didntReceiveEmail') : t('requestAgainIn')}
        {seconds === 0 ? (
          <span
            className='font-semibold cursor-pointer text-blue-100'
            onClick={onRequestAgain}
          >
            {`  ${t('requestAgain')}`}
          </span>
        ) : (
          <>
            <span className='font-bold text-textPrimary-100'>{` ${seconds} `}</span>
            <span>{t('seconds')}</span>
          </>
        )}
      </span>
    </div>
  );
};
