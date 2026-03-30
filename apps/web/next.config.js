/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@rateplate/core', '@rateplate/ui'],
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
};
module.exports = nextConfig;
