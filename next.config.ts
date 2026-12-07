import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/components/about", destination: "/#sobre", permanent: true },
      { source: "/components/contato", destination: "/#contato", permanent: true },
      { source: "/components/servicos", destination: "/#contato", permanent: true },
    ];
  },
};

export default nextConfig;
