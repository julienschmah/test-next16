import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ✅ Turbopack é padrão - sem necessidade de config extra
  // Para usar Webpack: npm run dev -- --webpack

  // Cache Components para melhor performance
  cacheComponents: true,

  // React Compiler para memoização automática
  // ⚠️ Nota: Experimental - desabilitado por padrão
  // Para habilitar: reactCompiler: true (requer babel-plugin-react-compiler)
  reactCompiler: false,

  // Turbopack File System Cache para builds mais rápidos
  experimental: {
    turbopackFileSystemCacheForDev: true,
  },

  // Image optimization
  images: {
    minimumCacheTTL: 14400, // 4 horas
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    formats: ["image/avif", "image/webp"],
  },

  // Headers de segurança
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        {
          key: "X-Content-Type-Options",
          value: "nosniff",
        },
        {
          key: "X-Frame-Options",
          value: "SAMEORIGIN",
        },
        {
          key: "X-XSS-Protection",
          value: "1; mode=block",
        },
      ],
    },
  ],
};

export default nextConfig;
