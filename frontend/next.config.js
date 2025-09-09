/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.externals.push("pino-pretty", "lokijs", "encoding");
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
  }
  
  module.exports = nextConfig