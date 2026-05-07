const nextConfig = {
  reactStrictMode: true,

  // 🔥 REQUIRED for Docker standalone build
  output: "standalone",

  // Helps avoid some build issues in containers
  swcMinify: true,

  // Optional but useful for AI-heavy apps
  experimental: {
    serverComponentsExternalPackages: ["@google-cloud/vertexai", "firebase-admin"],
  },

  eslint: {
    ignoreDuringBuilds: true, // prevents Docker build failures from lint errors
  },

  typescript: {
    ignoreBuildErrors: true, // ONLY for deployment (you can remove later)
  },
};

export default nextConfig;