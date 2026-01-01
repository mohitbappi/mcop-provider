'use client';

import AppLayout from '@/components/common/AppLayout';
import { Loader } from '@/components/loader';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { StoreType } from '@/lib/redux/store';
import { useSelector } from 'react-redux';

const ClinicLayout = ({ children }: { children: React.ReactNode }) => {
  const { loader } = useSelector<
    StoreType,
    GlobalStateModel
  >((state) => state.globalReducer);

  if (loader) {
    return <Loader showOverlay={false} />;
  }

  return (
    <div className=''>
      <div>
        <AppLayout />
        <div className={'xs:ml-0 sm:ml-0 mx:ml-16 mt-16'}>{children}</div>
      </div>
    </div>
  );
};

export default ClinicLayout;
