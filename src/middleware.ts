import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'es'],

  defaultLocale: 'en',
});

export const config = {
  matcher: ['/', '/(es|en)/:path*'],
};
