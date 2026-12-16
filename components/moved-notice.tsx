"use client";

import { usePathname } from "next/navigation";

const newSite = "https://tinacms-sprint-review.vercel.app";

export default function MovedNotice() {
  return (
    <p className="moved-notice">
      This site has moved and no longer gets updates. <a href={newSite + usePathname()}>Open this page on the new site</a>
    </p>
  );
}
