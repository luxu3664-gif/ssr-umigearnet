/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lumigear.com",
        pathname: "/wp-content/uploads/**"
      }
    ]
  }
};

export default nextConfig;
