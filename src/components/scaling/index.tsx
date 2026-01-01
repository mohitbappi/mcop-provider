import { ReactNode } from 'react';

interface ScalingProps {
  children: ReactNode;
}

export const Scaling = (props: ScalingProps) => {
  const { children } = props || {};

  return (
    <div className={'inline-block flex-grow lg:w-[calc(100vw-68px)]'}>
      <div className={'content'}>
        <div className='inline-block relative flex-grow w-full'>{children}</div>
      </div>
    </div>
  );
};
