import type { Metadata } from "next";
import { HomeClient } from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "Mini E-Commerce | Home",
  description: "Browse categories and featured products in this mini e-commerce demo.",
  openGraph: {
    title: "Mini E-Commerce | Home",
    description: "Browse categories and featured products in this mini e-commerce demo.",
    type: "website"
  }
};

export default function Page() {
  return <HomeClient />;
}
