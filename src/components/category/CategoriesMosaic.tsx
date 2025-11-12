import Image from "next/image";
import Link from "next/link";
import { Category } from "@/lib/api";
import { blurDataURL } from "@/lib/utils";

function spanClasses(index: number) {
  switch (index) {
    case 0:
      return "md:col-span-3 md:row-span-2";
    case 1:
      return "md:col-span-3 md:row-span-1";
    case 2:
      return "md:col-span-2 md:row-span-1";
    case 3:
      return "md:col-span-1 md:row-span-1";
    case 4:
      return "md:col-span-3 md:row-span-1";
    case 5:
      return "md:col-span-3 md:row-span-1";
    default:
      return "md:col-span-3 md:row-span-1";
  }
}

export function CategoriesMosaic({ categories }: { categories: Category[] }) {
  const list = categories.slice(0, 6);
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-6 md:auto-rows-[200px]">
      {list.map((cat, i) => (
        <Link
          href={`/products?category_id=${cat.id}`}
          key={cat.id}
          className={`group relative overflow-hidden rounded-xl border border-gray-100 ${spanClasses(i)}`}
        >
          <div className="absolute inset-0">
            <Image
              src={cat.image_url}
              alt={cat.name}
              fill
              sizes="(max-width:768px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              placeholder="blur"
              blurDataURL={blurDataURL(24, 24)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-0 backdrop-blur-0 transition duration-300 group-hover:opacity-100 group-hover:backdrop-blur-[2px]" />
          </div>
          <div className="relative z-10 flex h-full items-end">
            <div className="p-4 md:p-5 w-full">
              <div className="translate-y-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-2 py-1 text-[10px] font-medium text-gray-700 shadow-sm backdrop-blur">
                  <span>{cat.products_count} products</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-white md:text-lg">
                  {cat.name}
                </h3>
                {cat.description ? (
                  <p className="mt-1 line-clamp-2 text-xs text-white/80">
                    {cat.description}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}


