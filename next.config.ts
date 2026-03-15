/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  // Ensures fast refresh for your fluid glass animations
  experimental: {
    optimizePackageImports: ['framer-motion'],
  },
};
export default nextConfig;