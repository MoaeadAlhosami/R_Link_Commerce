import type { Metadata } from "next";
import { ProductDetailsClient } from "@/components/products/ProductDetailsClient";
import { getProduct } from "@/lib/api";

type PageProps = {
  params: { id: string };
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return {
      title: "Product | Mini E-Commerce"
    };
  }
  try {
    const product = await getProduct(id);
    return {
      title: `${product.name} | Mini E-Commerce`,
      description: product.description?.slice(0, 140) || "Product details",
      openGraph: {
        title: `${product.name} | Mini E-Commerce`,
        description: product.description?.slice(0, 140) || "Product details",
        images: product.main_image?.url ? [{ url: product.main_image.url }] : undefined
      }
    };
  } catch {
    return {
      title: "Product | Mini E-Commerce",
      description: "Product details"
    };
  }
}

export default function Page({ params }: PageProps) {
  const id = Number(params.id);
  return <ProductDetailsClient id={id} />;
}


