import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        "pino-pretty": false,
        "@react-native-async-storage/async-storage": false,
        "react-native": false,
        fs: false,
        net: false,
        tls: false,
      };
    }

    // Suppress warnings for optional dependencies
    config.ignoreWarnings = [
      ...(config.ignoreWarnings || []),
      {
        module: /@react-native-async-storage/,
        message: /Can't resolve '@react-native-async-storage\/async-storage'/,
      },
      {
        module: /pino/,
        message: /Can't resolve 'pino-pretty'/,
      },
    ];

    config.resolve.alias["@react-native-async-storage/async-storage"] =
      path.resolve(__dirname, "src/lib/emptyAsyncStorage.ts");

    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // cho phép mọi host HTTPS
      },
    ],
  },
};

export default nextConfig;
