"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/api";
import { blurDataURL, parseAmount } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ProductQuickView } from "@/components/product/ProductQuickView";
import { useCart } from "@/context/cart-context";
import { ShoppingCart, Eye, Heart } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const { addItem } = useCart();
  return (
    <div className="card group overflow-hidden">
      <button
        className="relative aspect-[4/5] w-full"
        onClick={() => setOpen(true)}
        aria-label={`Quick view ${product.name}`}
      >
        <Image
          src={product.main_image?.url || ""}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 20vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          placeholder="blur"
          blurDataURL={blurDataURL(24, 24)}
        />
      </button>
      <div className="p-4">
        <Link href={`/products/${product.id}`} className="line-clamp-2 text-sm font-semibold hover:text-brand">
          {product.name}
        </Link>
        <div className="mt-1 text-sm text-gray-500">{product.category?.name}</div>
        <div className="mt-2 text-brand">{product.price.formatted}</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.colors?.length ? <Badge>{product.colors.length} colors</Badge> : null}
          {product.sizes?.length ? <Badge>{product.sizes.length} sizes</Badge> : null}
        </div>
        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand text-white transition-all duration-200 hover:bg-brand-dark hover:shadow-lg active:scale-95"
            aria-label="Add to cart"
            onClick={() =>
              addItem({
                productId: product.id,
                name: product.name,
                priceAmount: parseAmount(product.price.amount),
                priceFormatted: product.price.formatted,
                mainImageUrl: product.main_image?.url || ""
              })
            }
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-700 transition-all duration-200 hover:border-brand hover:bg-gray-50 hover:text-brand active:scale-95"
            aria-label="Quick view"
            onClick={() => setOpen(true)}
          >
            <Eye className="h-5 w-5" />
          </button>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-300 bg-white text-red-500 transition-all duration-200 hover:border-red-500 hover:bg-red-50 active:scale-95"
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            {isFavorite ? (
              <Heart className="h-5 w-5 fill-red-500 text-red-500" />
            ) : (
              <Heart className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <ProductQuickView productId={product.id} open={open} onOpenChange={setOpen} />
    </div>
  );
}


