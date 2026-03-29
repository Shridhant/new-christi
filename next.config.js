/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "elshaddaiacademy.org" },
      { protocol: "https", hostname: "files.yappe.in" },
      { protocol: "https", hostname: "morungexpress.com" },
    ],
  },
};

module.exports = nextConfig;
