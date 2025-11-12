"use client";

import { useCategoriesQuery, useProductsQuery, Product } from "@/lib/api";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFilters, Filters } from "@/components/product/ProductFilters";
import { SkeletonGrid } from "@/components/shared/SkeletonGrid";
import { ErrorState } from "@/components/shared/ErrorState";
import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { parseAmount } from "@/lib/utils";

function applySort(products: Product[], sort: Filters["sort"]) {
  if (!sort || sort === "none") return products;
  const copy = [...products];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => parseAmount(a.price.amount) - parseAmount(b.price.amount));
    case "price-desc":
      return copy.sort((a, b) => parseAmount(b.price.amount) - parseAmount(a.price.amount));
    case "name-asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc":
      return copy.sort((a, b) => b.name.localeCompare(a.name));
    default:
      return products;
  }
}

export function ProductsClient() {
  const searchParams = useSearchParams();
  
  const filters: Filters = useMemo(() => ({
    search: searchParams.get("search") || "",
    category_id: searchParams.get("category_id")
      ? Number(searchParams.get("category_id"))
      : undefined,
    min_price: searchParams.get("min_price")
      ? Number(searchParams.get("min_price"))
      : undefined,
    max_price: searchParams.get("max_price")
      ? Number(searchParams.get("max_price"))
      : undefined,
    sort: (searchParams.get("sort") as Filters["sort"]) || "none"
  }), [searchParams]);

  const { data: categories } = useCategoriesQuery();
  const {
    data,
    isLoading,
    isError,
    refetch
  } = useProductsQuery({
    search: filters.search || undefined,
    category_id: filters.category_id,
    min_price: filters.min_price,
    max_price: filters.max_price
  });

  const sorted = useMemo(() => applySort(data || [], filters.sort), [data, filters.sort]);

  const onChange = useCallback((next: Filters) => {
  }, []);

  return (
    <section className="container py-10">
      <h1 className="mb-4 text-2xl font-semibold">Products</h1>
      <ProductFilters categories={categories || []} value={filters} onChange={onChange} />

      <div className="mt-6">
        {isLoading ? (
          <SkeletonGrid count={12} />
        ) : isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : !sorted || sorted.length === 0 ? (
          <div className="text-sm text-gray-600">No products found for this filter.</div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {sorted.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}


