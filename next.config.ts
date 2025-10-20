import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    typedRoutes: true,

    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "reforce.website.am",
                pathname: "/storage/**",
                port: "",
            },
        ],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        formats: ["image/webp", "image/avif"],
    },

    // env: {
    //     BASE_URL: process.env.BASE_URL,
    // },
};

export default nextConfig;
