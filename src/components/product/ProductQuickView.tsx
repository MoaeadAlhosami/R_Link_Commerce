"use client";

import { useProductQuery } from "@/lib/api";
import { Modal, ModalClose, ModalHeader } from "@/components/ui/modal";
import Image from "next/image";
import { blurDataURL, parseAmount } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";

export function ProductQuickView({
  productId,
  open,
  onOpenChange
}: {
  productId: number;
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const { data, isLoading, isError, refetch } = useProductQuery(productId);
  const { addItem } = useCart();

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <div className="relative">
        <ModalClose />
        <ModalHeader title="Product Details" />
        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="aspect-square skeleton rounded-md" />
            <div className="space-y-3">
              <div className="h-6 w-2/3 skeleton rounded" />
              <div className="h-4 w-1/2 skeleton rounded" />
              <div className="h-4 w-1/3 skeleton rounded" />
              <div className="h-10 w-40 skeleton rounded" />
            </div>
          </div>
        ) : isError || !data ? (
          <div className="text-sm text-gray-600">
            Failed to load product.{" "}
            <button className="underline" onClick={() => refetch()}>
              Retry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-md border">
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
            <div>
              <h3 className="text-xl font-semibold">{data.name}</h3>
              <p className="mt-2 text-brand">{data.price.formatted}</p>
              <p className="mt-3 text-sm text-gray-600 line-clamp-5">{data.description}</p>
              <div className="mt-3 text-sm text-gray-700">
                <div>Category: <span className="font-medium">{data.category?.name}</span></div>
                {data.colors?.length ? (
                  <div className="mt-1">Colors: {data.colors.map((c) => c.name).join(", ")}</div>
                ) : null}
                {data.sizes?.length ? (
                  <div className="mt-1">Sizes: {data.sizes.map((s) => s.name).join(", ")}</div>
                ) : null}
              </div>
              <div className="mt-4 flex gap-3">
                <Button
                  onClick={() => {
                    addItem(
                      {
                        productId: data.id,
                        name: data.name,
                        priceAmount: parseAmount(data.price.amount),
                        priceFormatted: data.price.formatted,
                        mainImageUrl: data.main_image?.url || ""
                      },
                      1
                    );
                    onOpenChange(false);
                  }}
                >
                  Add to Cart
                </Button>
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}


