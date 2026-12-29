/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // O preview corre num host separado (porta-*.e2b.app). Sem isto, o acesso a
  // /_next/* (HMR, chunks, imagens optimizadas) é tratado como cross-origin.
  allowedDevOrigins: ["*.e2b.app"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
};

export default nextConfig;
