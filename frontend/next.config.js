/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    config.externals.push("pino-pretty", "lokijs", "encoding");
    
    // Handle node modules that need to be polyfilled for Vercel
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
        stream: false,
        url: false,
        zlib: false,
        http: false,
        https: false,
        assert: false,
        os: false,
        path: false,
      };
    }
    return config;
  },
  experimental: {
    externalDir: true,
  },
  // Environment variables
  env: {
    NEXT_PUBLIC_APP_NAME: 'EaziPay',
    NEXT_PUBLIC_APP_DESCRIPTION: 'Send crypto using phone numbers',
    NEXT_PUBLIC_NETWORK_NAME: 'Somnia Testnet',
    NEXT_PUBLIC_CHAIN_ID: '50312',
  },
  
  // Performance settings
  compress: true,
  poweredByHeader: false,
  trailingSlash: false,
  reactStrictMode: true,
  
  // Vercel deployment settings
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true, // Skip ESLint during builds for Vercel
  },
  typescript: {
    ignoreBuildErrors: false, // Keep TypeScript checking enabled
  },
}
  
  module.exports = nextConfig