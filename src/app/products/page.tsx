import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsClient } from "@/components/products/ProductsClient";
import { SkeletonGrid } from "@/components/shared/SkeletonGrid";

export const metadata: Metadata = {
  title: "Products | Mini E-Commerce",
  description: "Browse all products with powerful filters and sorting.",
  openGraph: {
    title: "Products | Mini E-Commerce",
    description: "Browse all products with powerful filters and sorting.",
    type: "website"
  }
};

export default function Page() {
  return (
    <Suspense fallback={
      <section className="container py-10">
        <h1 className="mb-4 text-2xl font-semibold">Products</h1>
        <SkeletonGrid count={12} />
      </section>
    }>
      <ProductsClient />
    </Suspense>
  );
}


