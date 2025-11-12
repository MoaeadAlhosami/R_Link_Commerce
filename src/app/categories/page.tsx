import type { Metadata } from "next";
import { CategoriesClient } from "@/components/categories/CategoriesClient";

export const metadata: Metadata = {
  title: "Categories | Mini E-Commerce",
  description: "Explore all product categories available in the store.",
  openGraph: {
    title: "Categories | Mini E-Commerce",
    description: "Explore all product categories available in the store.",
    type: "website"
  }
};

export default function Page() {
  return <CategoriesClient />;
}


