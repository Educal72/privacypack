import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "export",
    basePath: "/packcreator",
    trailingSlash: true,
    outputFileTracingRoot: process.cwd(),
    images: {
        unoptimized: true,
        localPatterns: [{ pathname: "/**" }],
    },
};

export default nextConfig;
