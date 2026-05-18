/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "zetamoving.com" }
    ]
  }
};

module.exports = nextConfig;
