import type { NextConfig } from "next";

const __next_config: NextConfig = {
  poweredByHeader : false,
  reactStrictMode : true,
  turbopack       : {
    root : process.cwd(),
  },
};

export default __next_config;
