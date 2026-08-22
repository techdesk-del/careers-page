import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Careers | UrbanGaon - Real Estate Advisory",
  description: "Join UrbanGaon's team of curious and courageous minds. Explore current openings in Real Estate Research, Land Acquisition, Product Planning, Marketing & Sales Strategy, Hyper Growth Strategies, and Customer Delight Practices.",
  keywords: "UrbanGaon careers, real estate jobs, land acquisition jobs, research analyst Jaipur",
  openGraph: {
    title: "Careers | UrbanGaon",
    description: "The Big Move, You've Built. Now Leap. Join Now.",
    url: "https://urbangaon.com/careers/",
    siteName: "UrbanGaon",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  );
}
