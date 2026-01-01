/** @type {import('next').NextConfig} */

import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig = {
    images: {
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'grasprelief-admin-content-dev.s3.us-west-2.amazonaws.com',
                port: '',
                pathname: '**',
            },
            {
                protocol: 'https',
                hostname: 'grasprelief-admin-content-dev.s3.amazonaws.com',
                port: '',
                pathname: '**',
            },
            {
                protocol: 'https',
                hostname: 'grasprelief-patient-content-dev.s3.us-west-2.amazonaws.com',
                port: '',
                pathname: '**',
            },
            {
                protocol: 'https',
                hostname: 'grasprelief-patient-content-dev.s3.amazonaws.com',
                port: '',
                pathname: '**',
            },
        ],
    },
};

export default withNextIntl(nextConfig);
