import React from "react";
import MovedNotice from "../components/moved-notice";
import "./globals.css";

export const metadata = {
  title: "Sprint Reviews",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MovedNotice />
        <main>{children}</main>
      </body>
    </html>
  );
}
