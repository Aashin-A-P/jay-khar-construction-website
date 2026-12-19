/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    const headers = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=()' },
      { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
    ];

    if (process.env.NODE_ENV === 'production') {
      // Check resource restrictions before enforcing them on the site.
      headers.push({
        key: 'Content-Security-Policy-Report-Only',
        value: [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline'",
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: https://images.unsplash.com",
          "font-src 'self'",
          "connect-src 'self' https://maps.google.com https://www.google.com",
          "frame-src https://maps.google.com https://www.google.com",
          "form-action 'self'",
        ].join('; '),
      });
    }

    return [{ source: '/:path*', headers }];
  },
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: false },
      { source: '/services', destination: '/#services', permanent: false },
      { source: '/projects/:slug*', destination: '/#projects', permanent: false },
      { source: '/careers', destination: '/#careers', permanent: false },
      { source: '/contact', destination: '/#contact', permanent: false },
    ];
  },
};

export default nextConfig;
