import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "i.ytimg.com",
      "img.youtube.com",
      "lh3.googleusercontent.com",
      "avatars.githubusercontent.com",
      "tse1.mm.bing.net",
      "tse2.mm.bing.net",
      "yt3.googleusercontent.com",
      "tse4.mm.bing.net",
    ],
  },
};

export default nextConfig;
