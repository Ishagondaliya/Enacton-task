import type { NextConfig } from "next";
import withFlowbiteReact from "flowbite-react/plugin/nextjs";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ['images2.imgbox.com', 'imgur.com', 'i.imgur.com', 'farm5.staticflickr.com', 'pbs.twimg.com', 'www.spacex.com'],
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://api.spacexdata.com/v3/:path*'
      }
    ];
  }
};

export default withFlowbiteReact(nextConfig);