import { buildQueryString } from "@/lib/utils";
import { useQuery, UseQueryResult } from "@tanstack/react-query";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export type Category = {
  id: number;
  name: string;
  description: string;
  image_url: string;
  created_at: string;
  updated_at: string;
  products_count: number;
};

export type Price = {
  amount: string;
  formatted: string;
};

export type NamedEntity = {
  id: number;
  name: string;
};

export type ProductImage = {
  id: number;
  url: string;
};

export type Product = {
  id: number;
  name: string;
  description: string;
  price: Price;
  category: NamedEntity;
  colors: NamedEntity[];
  sizes: NamedEntity[];
  main_image: ProductImage;
  gallery_images: ProductImage[];
  created_at: string;
  updated_at: string;
};

type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type ProductQueryParams = {
  search?: string;
  min_price?: number;
  max_price?: number;
  category_id?: number;
};

async function apiFetch<T>(path: string): Promise<T> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base) {
    throw new Error(
      "Missing NEXT_PUBLIC_API_BASE_URL. Please set it in .env.local."
    );
  }
  const url = `${base}${path}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    const message = `Request failed with status ${res.status}`;
    throw new Error(message);
  }
  const json = (await res.json()) as ApiResponse<T>;
  if (!json.success) {
    throw new Error(json.message || "Request failed");
  }
  return json.data;
}

export async function getCategories(): Promise<Category[]> {
  return apiFetch<Category[]>("/categories");
}

export async function getProducts(
  params?: ProductQueryParams
): Promise<Product[]> {
  const qs = params ? buildQueryString(params) : "";
  return apiFetch<Product[]>(`/products${qs}`);
}

export async function getProduct(id: number): Promise<Product> {
  return apiFetch<Product>(`/products/${id}`);
}

export function useCategoriesQuery(): UseQueryResult<Category[], Error> {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories
  });
}

export function useProductsQuery(
  params?: ProductQueryParams
): UseQueryResult<Product[], Error> {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => getProducts(params)
  });
}

export function useProductQuery(
  id?: number
): UseQueryResult<Product, Error> {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => {
      if (!id && id !== 0) throw new Error("Product id is required");
      return getProduct(id);
    },
    enabled: typeof id === "number"
  });
}


