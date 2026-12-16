/** @type {import('next').NextConfig} */

module.exports = {
  env: { NEXT_PUBLIC_SITE_VERSION: require("./package.json").version },
  // Reviews lived at /sprint/<file> before the site took the starter's routes. Not permanent, so a
  // rollback is not stuck behind a cached redirect.
  async redirects() {
    return [
      { source: "/sprint/:filename", destination: "/review/:filename", permanent: false },
      // This repo is archived, so a save from its own editor would fail.
      { source: "/admin/:path*", destination: "https://tinacms-sprint-review.vercel.app/admin/index.html", permanent: false },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/admin",
        destination: "/admin/index.html",
      },
    ];
  },
};
