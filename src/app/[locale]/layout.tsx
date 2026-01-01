'use strict';

import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Suspense } from 'react';
import { getMessages } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import Providers from '@/lib/redux/provider';
import AuthProvider from '@/lib/authProvider';

const RootLayout = async ({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) => {
  const messages = await getMessages();
  return (
    <html
      lang={locale}
      suppressHydrationWarning
      id='root'
    >
      <head>
        <link
          rel='preconnect'
          href='https://fonts.googleapis.com'
        />
        <link
          rel='preconnect'
          href='https://fonts.gstatic.com'
        />
        <link
          href='https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,100..900;1,100..900&display=swap'
          rel='stylesheet'
        />
      </head>
      <body>
        <Providers>
          <AuthProvider>
            <NextIntlClientProvider messages={messages}>
              <ThemeProvider
                attribute='class'
                defaultTheme='light'
                enableSystem
                disableTransitionOnChange
              >
                <Suspense>{children}</Suspense>
              </ThemeProvider>
            </NextIntlClientProvider>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
