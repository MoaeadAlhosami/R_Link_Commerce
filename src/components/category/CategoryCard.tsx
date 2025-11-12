import Image from "next/image";
import Link from "next/link";
import { Category } from "@/lib/api";
import { blurDataURL } from "@/lib/utils";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/products?category_id=${category.id}`} className="card group overflow-hidden">
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={category.image_url}
          alt={category.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          placeholder="blur"
          blurDataURL={blurDataURL(24, 24)}
        />
      </div>
      <div className="p-4">
        <h3 className="text-base font-semibold">{category.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-gray-600">{category.description}</p>
        <p className="mt-3 text-xs text-gray-500">{category.products_count} products</p>
      </div>
    </Link>
  );
}


