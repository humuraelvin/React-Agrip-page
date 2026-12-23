import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  weight: "variable",
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://react-agrip-page.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Zou — A new way to invest in agriculture",
  description:
    "Zou connects investors with farmers, ranchers and foresters. Reserve a farm share, back a harvest and grow with the people who grow your food.",
  openGraph: {
    title: "Zou — A new way to invest in agriculture",
    description:
      "Reserve a farm share, back a harvest and grow with the people who grow your food.",
    url: siteUrl,
    siteName: "Zou",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zou — A new way to invest in agriculture",
    description:
      "Reserve a farm share, back a harvest and grow with the people who grow your food.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
