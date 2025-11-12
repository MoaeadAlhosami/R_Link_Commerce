import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/app/providers";

export const metadata: Metadata = {
  title: "Mini E-Commerce",
  description: "A mini e-commerce demo built with Next.js, Tailwind, and React Query.",
  openGraph: {
    title: "Mini E-Commerce",
    description: "Browse categories and products in this mini e-commerce demo.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
