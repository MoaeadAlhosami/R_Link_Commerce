"use client";

import { useCategoriesQuery } from "@/lib/api";
import { SkeletonGrid } from "@/components/shared/SkeletonGrid";
import { ErrorState } from "@/components/shared/ErrorState";
import { CategoryCard } from "@/components/category/CategoryCard";

export function CategoriesClient() {
  const { data, isLoading, isError, refetch } = useCategoriesQuery();
  return (
    <section className="container py-10">
      <h1 className="mb-6 text-2xl font-semibold">Categories</h1>
      {isLoading ? (
        <SkeletonGrid count={12} />
      ) : isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : !data || data.length === 0 ? (
        <div className="text-sm text-gray-600">No categories available.</div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {data.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      )}
    </section>
  );
}


