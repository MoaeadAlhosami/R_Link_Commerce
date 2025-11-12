"use client";

import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Category, ProductQueryParams } from "@/lib/api";
import { useRouter } from "next/navigation";

type SortOption = "price-asc" | "price-desc" | "name-asc" | "name-desc" | "none";

export type Filters = ProductQueryParams & { sort?: SortOption };

export function ProductFilters({
  categories,
  value,
  onChange
}: {
  categories: Category[];
  value: Filters;
  onChange: (next: Filters) => void;
}) {
  const [local, setLocal] = useState<Filters>(value);
  const router = useRouter();

  useEffect(() => {
    setLocal(value);
  }, [value]);

  useEffect(() => {
    const qs = new URLSearchParams();
    if (local.search) qs.set("search", local.search);
    if (local.category_id) qs.set("category_id", String(local.category_id));
    if (local.min_price !== undefined) qs.set("min_price", String(local.min_price));
    if (local.max_price !== undefined) qs.set("max_price", String(local.max_price));
    if (local.sort && local.sort !== "none") qs.set("sort", local.sort);
    const str = qs.toString();
    router.replace(`/products${str ? `?${str}` : ""}`);
  }, [local, router]);

  const categoryOptions = useMemo(
    () => [{ label: "All categories", value: "" }].concat(categories.map((c) => ({ label: c.name, value: String(c.id) }))),
    [categories]
  );

  return (
    <div className="grid grid-cols-1 gap-3 rounded-lg border bg-white p-4 md:grid-cols-2 lg:grid-cols-6">
      <Input
        placeholder="Search products"
        value={local.search || ""}
        onChange={(e) => setLocal((s) => ({ ...s, search: e.target.value }))}
      />
      <Select
        placeholder="Category"
        value={local.category_id ? String(local.category_id) : ""}
        onValueChange={(v) => setLocal((s) => ({ ...s, category_id: v ? Number(v) : undefined }))}
        options={categoryOptions}
      />
      <Input
        type="number"
        placeholder="Min price"
        value={local.min_price ?? ""}
        onChange={(e) =>
          setLocal((s) => ({ ...s, min_price: e.target.value ? Number(e.target.value) : undefined }))
        }
      />
      <Input
        type="number"
        placeholder="Max price"
        value={local.max_price ?? ""}
        onChange={(e) =>
          setLocal((s) => ({ ...s, max_price: e.target.value ? Number(e.target.value) : undefined }))
        }
      />
      <Select
        placeholder="Sort"
        value={local.sort || "none"}
        onValueChange={(v) => setLocal((s) => ({ ...s, sort: (v as SortOption) || "none" }))}
        options={[
          { label: "No sorting", value: "none" },
          { label: "Price: Low to High", value: "price-asc" },
          { label: "Price: High to Low", value: "price-desc" },
          { label: "Name A–Z", value: "name-asc" },
          { label: "Name Z–A", value: "name-desc" }
        ]}
      />
      <Button
        variant="outline"
        onClick={() =>
          setLocal({
            search: "",
            category_id: undefined,
            min_price: undefined,
            max_price: undefined,
            sort: "none"
          })
        }
      >
        Reset
      </Button>
    </div>
  );
}


