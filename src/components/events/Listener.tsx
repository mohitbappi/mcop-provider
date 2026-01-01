import { useSelector } from 'react-redux';
import { RootState } from '@/lib/redux/rootReducers';
import React from 'react';
import { Loader } from '@/components/loader';
import { Alert, Snackbar } from '@mui/material';
import { useTranslations } from 'next-intl';

const Listener: React.FC = () => {
  const t = useTranslations();
  const loading = useSelector(
    (state: RootState) => state?.globalEventReducer?.loading,
  );
  const toast = useSelector(
    (state: RootState) => state?.globalEventReducer?.toast,
  );
  if (toast.visible) {
    return (
      <Snackbar
        open={toast.visible}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          severity={toast.type}
          sx={{ width: '100%' }}
        >
          {t(toast.message)}
        </Alert>
      </Snackbar>
    );
  }

  if (loading) {
    return <Loader showOverlay={true} />;
  }
  return <div />;
};

export default Listener;
