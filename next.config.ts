import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Naujienų puslapis pašalintas — senos nuorodos veda į pradžią.
  async redirects() {
    return [{ source: "/naujienos", destination: "/", permanent: true }];
  },
};

export default nextConfig;
