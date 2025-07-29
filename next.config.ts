import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // This is to allow the Next.js dev server to accept requests from the
  // Firebase Studio environment.
  allowedDevOrigins: ['https://*.cloudworkstations.dev'],
  experimental: {
    // Legacy experimental options can be kept here if needed
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
      }
    ],
  },
  async rewrites() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!supabaseUrl) {
      console.warn('Supabase URL is not defined, rewrites for Supabase will not be configured.');
      return [];
    }

    // Extract the hostname for the rewrite rule.
    const supabaseHostname = new URL(supabaseUrl).hostname;

    return [
      {
        source: '/api/supabase/:path*',
        destination: `https://:hostname/rest/v1/:path*`,
        // The destination hostname is dynamically set from the environment variable.
        // We need to provide a placeholder here, which will be overridden.
        // This is a known workaround for dynamically setting the host.
        // The actual rewrite will use the hostname from the `host` property.
        // See: https://github.com/vercel/next.js/discussions/23841#discussioncomment-5329622
        destination: `https://${supabaseHostname}/:path*`,
      },
    ];
  },
};

export default nextConfig;
