import Link from "next/link";
import { Product } from "@/types";
import Badge from "@/components/ui/Badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const price = product.attributes?.price ?? product.attributes?.narx ?? null;

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-200 group-hover:shadow-lg group-hover:-translate-y-0.5 group-hover:border-indigo-200">
        {/* Placeholder image */}
        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-linear-to-br from-indigo-50 to-purple-50">
          <div className="flex flex-col items-center gap-2 text-indigo-300 transition-transform duration-200 group-hover:scale-110">
            <svg className="h-14 w-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.8} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10" />
            </svg>
          </div>
          {product.attributes?.brand && (
            <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-zinc-700 shadow-sm backdrop-blur-sm">
              {product.attributes.brand as string}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {product.category && (
            <Badge variant="default">{product.category.name}</Badge>
          )}
          <h3 className="mt-2 text-sm font-semibold text-zinc-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
          {product.description && (
            <p className="mt-1 text-xs text-zinc-500 line-clamp-2 leading-relaxed">{product.description}</p>
          )}
          <div className="mt-3 flex items-center justify-between">
            {price != null ? (
              <span className="text-base font-bold text-indigo-600">
                {Number(price).toLocaleString()} so'm
              </span>
            ) : (
              <span className="text-sm font-medium text-zinc-400 italic">Narx so'rang</span>
            )}
            {product.avg_rating != null && (
              <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-600">
                ⭐ {product.avg_rating.toFixed(1)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
