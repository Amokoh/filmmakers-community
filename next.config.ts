// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // ...any existing config…
  allowedDevOrigins: [
    'http://169.254.37.170',  // your LAN IP + port
    'http://localhost:3000'        // if you also use localhost
  ],
};

module.exports = nextConfig;