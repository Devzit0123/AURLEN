import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YOURSHOP — Take In. Stand Out.",
  description: "Premium Bangladeshi Fashion Brand",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}