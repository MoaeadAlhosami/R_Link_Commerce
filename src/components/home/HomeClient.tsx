"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCategoriesQuery, useProductsQuery } from "@/lib/api";
import { CategoryCard } from "@/components/category/CategoryCard";
import { CategoriesMosaic } from "@/components/category/CategoriesMosaic";
import { ProductCard } from "@/components/product/ProductCard";
import { SkeletonGrid } from "@/components/shared/SkeletonGrid";
import { ErrorState } from "@/components/shared/ErrorState";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Sparkles, ArrowRight, ShieldCheck, Truck, Headphones } from "lucide-react";

export function HomeClient() {
  const {
    data: categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
    refetch: refetchCategories
  } = useCategoriesQuery();

  const {
    data: products,
    isLoading: productsLoading,
    isError: productsError,
    refetch: refetchProducts
  } = useProductsQuery({});

  return (
    <div>
      <section className="relative overflow-hidden py-20 text-white">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-dark via-[#1f2937] to-brand-accent" />
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-20 [background:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:36px_36px]" />
        <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-gradient-to-br from-white/10 to-transparent blur-2xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-72 w-72 rounded-full bg-indigo-400/20 blur-2xl" />

        <div className="container relative">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs backdrop-blur"
              >
                <Sparkles className="h-4 w-4" />
                New season arrivals
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl"
              >
                Discover Your Style
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="mt-4 max-w-xl text-sm text-gray-200 md:text-base"
              >
                Explore curated categories and featured products. Fast, modern, and delightful shopping
                experience—built with Next.js and Tailwind.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <Link href="/products">
                  <Button className="bg-[#6366ED] text-white hover:bg-[#6366ED] hover:text-white">
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/categories">
                  <Button variant="outline" className="border-white/40 text-gray-900 hover:border-[#6366ED] hover:bg-[#6366ED] hover:text-white ">
                    Browse Categories
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.26 }}
                className="mt-8 grid grid-cols-1 gap-3 text-sm text-gray-200 sm:grid-cols-3"
              >
                <div className="flex items-center gap-2 rounded-lg bg-white/5 p-3 backdrop-blur">
                  <Truck className="h-5 w-5" />
                  Free shipping
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-white/5 p-3 backdrop-blur">
                  <ShieldCheck className="h-5 w-5" />
                  Secure checkout
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-white/5 p-3 backdrop-blur">
                  <Headphones className="h-5 w-5" />
                  24/7 support
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative mx-auto w-full max-w-sm"
            >
              <div className="absolute -inset-6 rounded-2xl bg-gradient-to-tr from-white/10 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-8 text-white shadow-2xl backdrop-blur">
                <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-white/15">
                  <ShoppingBag className="h-10 w-10" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Stylish picks</h3>
                <p className="mt-2 text-sm text-gray-200">
                  Handpicked favorites that look great on any occasion. Tap below to explore the full
                  collection.
                </p>
                <div className="mt-6">
                  <Link href="/products">
                    <Button className="bg-brand-accent text-white hover:bg-indigo-600">
                      Explore products
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Categories</h2>
          <Link href="/categories" className="text-sm text-brand hover:underline hover:text-blue-400">
            View all
          </Link>
        </div>
        {categoriesLoading ? (
          <SkeletonGrid count={6} />
        ) : categoriesError ? (
          <ErrorState onRetry={() => refetchCategories()} />
        ) : !categories || categories.length === 0 ? (
          <div className="text-sm text-gray-600">No categories available.</div>
        ) : (
          <CategoriesMosaic categories={categories} />
        )}
      </section>

      <section className="container py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured products</h2>
          <Link href="/products" className="text-sm text-brand hover:underline hover:text-blue-400">
            Browse all
          </Link>
        </div>
        {productsLoading ? (
          <SkeletonGrid count={8} />
        ) : productsError ? (
          <ErrorState onRetry={() => refetchProducts()} />
        ) : !products || products.length === 0 ? (
          <div className="text-sm text-gray-600">No products available.</div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {products.slice(0, 10).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}


