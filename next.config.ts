import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    images: {
        unoptimized: true,
    },
    experimental: {
        // Child processes talk to Turbopack over 127.0.0.1. Host sandboxes
        // refuse that connection, so PostCSS runs in worker threads instead.
        turbopackPluginRuntimeStrategy: "workerThreads",
    },
};

export default nextConfig;
