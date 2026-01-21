/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // Webpack configuration for custom loaders (used in feature branches)
  webpack: (config, { isServer }) => {
    // GLSL shader support (enabled in feature/shaders branch)
    // config.module.rules.push({
    //   test: /\.(glsl|vs|fs|vert|frag)$/,
    //   use: ['raw-loader', 'glslify-loader'],
    // });

    return config;
  },

  // Image optimization configuration
  images: {
    formats: ['image/avif', 'image/webp'],
  },

  // Experimental features
  experimental: {
    // Enable if using server actions
    // serverActions: true,
  },
};

export default nextConfig;
