import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Android Vulnerability Scanner - Project Brief",
  description: "Slide deck summarizing the hybrid AI-powered Android APK vulnerability scanner."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
