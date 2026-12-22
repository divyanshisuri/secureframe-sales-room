import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Secureframe Sales Room",
  description:
    "A digital sales room for Meridian Robotics: one branded destination per deal, with live engagement visibility for the rep.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
