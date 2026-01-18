/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'images.unsplash.com',
      'plus.unsplash.com', 
      'www.istockphoto.com',
      'via.placeholder.com',
      'picsum.photos',
    ],
    unoptimized: process.env.NODE_ENV === 'development',
  },
};

export default nextConfig;