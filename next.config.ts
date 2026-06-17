// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   reactCompiler: true,
// };

// export default nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
         hostname: "**",
        port: "",
        pathname: "/**",
        // hostname: 'images.unsplash.com',
      },
    ],
  },
};

module.exports = nextConfig;
