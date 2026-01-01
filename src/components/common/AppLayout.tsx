'use client';
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import SideDrawer from '@/components/common/SideDrawer';
import MainHeader from '@/components/common/MainHeader';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import theme from '@/app/[locale]/theme';

export default function AppLayout() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className={'flex'}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        <MainHeader />
        <SideDrawer
          isOpen={open}
          onDrawChange={setOpen}
        />
      </MuiThemeProvider>
    </div>
  );
}
