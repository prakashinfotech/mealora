/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {},
  images: {
    // Serve remote images as-is instead of through /_next/image: the production
    // server cannot reach images.unsplash.com, so server-side optimisation failed
    // (500) for every restaurant/dish photo. Browsers load them directly instead.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
