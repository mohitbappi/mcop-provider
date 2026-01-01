'use client';

import { store } from '@/lib/redux/store';
import { PropsWithChildren } from 'react';

import { Provider } from 'react-redux';

const ReduxProvider = ({ children }: PropsWithChildren<any>) => {
  return <Provider store={store}>{children}</Provider>;
};

export default ReduxProvider;
