import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pixelwind Technologies | IT Training & Career Development",
  description:
    "ISO 9001:2015 certified IT training, corporate skill development, staffing solutions and career growth services in Andhra Pradesh, India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "'Poppins', sans-serif" }}>{children}</body>
    </html>
  );
}
