'use client';

import { PropsWithChildren } from 'react';
import ReduxProvider from './reduxProvider';

const Providers = ({ children }: PropsWithChildren<any>) => {
  return <ReduxProvider>{children}</ReduxProvider>;
};

export default Providers;
