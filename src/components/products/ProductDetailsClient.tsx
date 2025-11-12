"use client";

import { useProductQuery } from "@/lib/api";
import { SkeletonGrid } from "@/components/shared/SkeletonGrid";
import { ErrorState } from "@/components/shared/ErrorState";
import Image from "next/image";
import { blurDataURL, parseAmount } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";

export function ProductDetailsClient({ id }: { id: number }) {
  const { data, isLoading, isError, refetch } = useProductQuery(id);
  const { addItem } = useCart();
  if (isLoading) {
    return (
      <section className="container py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="aspect-square skeleton rounded-lg" />
          <div className="space-y-4">
            <div className="h-7 w-2/3 skeleton rounded" />
            <div className="h-5 w-1/3 skeleton rounded" />
            <div className="h-4 w-1/2 skeleton rounded" />
            <div className="h-4 w-3/4 skeleton rounded" />
            <div className="h-10 w-40 skeleton rounded" />
          </div>
        </div>
      </section>
    );
  }
  if (isError || !data) {
    return (
      <section className="container py-10">
        <ErrorState onRetry={() => refetch()} />
      </section>
    );
  }

  return (
    <section className="container py-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-lg border">
            <Image
              src={data.main_image?.url || ""}
              alt={data.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              placeholder="blur"
              blurDataURL={blurDataURL(24, 24)}
            />
          </div>
          {data.gallery_images?.length ? (
            <div className="mt-4 grid grid-cols-5 gap-2">
              {data.gallery_images.map((img) => (
                <div key={img.id} className="relative aspect-square overflow-hidden rounded border">
                  <Image
                    src={img.url}
                    alt={data.name}
                    fill
                    sizes="100px"
                    className="object-cover"
                    placeholder="blur"
                    blurDataURL={blurDataURL(12, 12)}
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{data.name}</h1>
          <div className="mt-2 text-brand">{data.price.formatted}</div>
          <div className="mt-1 text-sm text-gray-600">Category: {data.category?.name}</div>
          <p className="mt-4 whitespace-pre-line text-sm text-gray-700">{data.description}</p>
          {data.colors?.length ? (
            <div className="mt-4 text-sm">
              <span className="font-medium">Colors:</span>{" "}
              {data.colors.map((c) => c.name).join(", ")}
            </div>
          ) : null}
          {data.sizes?.length ? (
            <div className="mt-2 text-sm">
              <span className="font-medium">Sizes:</span>{" "}
              {data.sizes.map((s) => s.name).join(", ")}
            </div>
          ) : null}
          <div className="mt-6 flex gap-3">
            <Button
              onClick={() =>
                addItem({
                  productId: data.id,
                  name: data.name,
                  priceAmount: parseAmount(data.price.amount),
                  priceFormatted: data.price.formatted,
                  mainImageUrl: data.main_image?.url || ""
                })
              }
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}


