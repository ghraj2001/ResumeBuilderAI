/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Handle html files from node modules (like mapbox/node-pre-gyp)
    config.module.rules.push({
      test: /\.html$/,
      loader: 'ignore-loader',
    });

    // Ignore specific problematic modules
    config.resolve.alias = {
      ...config.resolve.alias,
      '@mapbox/node-pre-gyp': false,
      'aws-sdk': false,
      'mock-aws-s3': false,
      'nock': false,
      'fs': false,
      'child_process': false,
      'net': false,
      'tls': false,
      'fs.realpath': false,
    };

    // Add fallbacks for node.js core modules
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      os: false,
      crypto: false,
    };

    return config;
  },
  // Disable Turbopack
  experimental: {}
};

export default nextConfig; 