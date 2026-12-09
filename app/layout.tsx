import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@radix-ui/themes/styles.css";
import "./globals.css";

import { Theme } from "@radix-ui/themes";
import Navbar from "./Components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Parham Abdolmohammadi",
  description: "Parham Abdolmohammadi's Personal Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Dark Radix theme with a cyan accent to match the site colors.
            hasBackground={false} lets the navy body background show through. */}
        <Theme
          appearance="dark"
          accentColor="cyan"
          grayColor="slate"
          hasBackground={false}
        >
          <Navbar />
          {children}
        </Theme>
      </body>
    </html>
  );
}
