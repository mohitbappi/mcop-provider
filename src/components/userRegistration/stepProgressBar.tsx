'use client';

import { StepProgressBarProps } from '@/lib/models/stepProgressBar';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

export const StepProgressBar = (props: StepProgressBarProps) => {
  const { steps, currentStep, filledStep, onChangeStep } = props || {};
  const t = useTranslations();
  const [selectedStep, setSelectedStep] = useState(currentStep);

  useEffect(() => {
    setSelectedStep(currentStep);
  }, [currentStep]);

  const getTextColor = (index: number) => {
    if (selectedStep === index) {
      return 'text-blue-100 font-semibold';
    }
    if (filledStep > index) {
      return 'text-green-100 font-semibold';
    }

    return 'text-textPrimary-100/30 font-normal';
  };

  const getBgColor = (index: number) => {
    if (selectedStep === index) {
      return 'bg-blue-100';
    }
    if (filledStep > index) {
      return 'bg-green-100';
    }

    return 'bg-textSecondary-100/40';
  };

  const onSelectStep = (index: number) => {
    setSelectedStep(index);
    onChangeStep(index);
  };

  return (
    <div className='flex flex-col items-center cursor-pointer mt-20'>
      <div className='flex items-center'>
        {steps.map((step, index) => {
          return (
            <div
              className={`flex ${index !== steps.length - 1 && 'mr-[62px]'}`}
              onClick={() => (filledStep >= index ? onSelectStep(index) : null)}
            >
              <span
                className={`font-exo2 xs:text-base text-2xl ${getTextColor(index)} uppercase`}
              >
                {t(step)}
              </span>
            </div>
          );
        })}
      </div>
      <div className='flex mt-4'>
        {steps.map((_step, index) => {
          return (
            <div className='flex items-center flex-1'>
              <div
                className={`w-12 h-1.5 ${getBgColor(index)} rounded-[20px]`}
                onClick={() =>
                  filledStep >= index ? onSelectStep(index) : null
                }
              />
              {index !== steps.length - 1 && (
                <div className='h-[1px] xs:w-[83px] w-[113px] bg-borderColor' />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
