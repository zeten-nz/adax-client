import { notFound } from "next/navigation";
import Link from "next/link";
import { productsService } from "@/services/products.service";
import { reviewsService } from "@/services/reviews.service";
import { Review } from "@/types";
import Badge from "@/components/ui/Badge";
import ProductCard from "@/components/products/ProductCard";

interface Props {
  params: Promise<{ id: string }>;
}

async function getProduct(id: number) {
  try {
    return await productsService.getById(id);
  } catch {
    return null;
  }
}

async function getReviews(productId: number) {
  try {
    return await reviewsService.getByProduct(productId);
  } catch {
    return { reviews: [], avg_rating: null, total: 0 };
  }
}

async function getRelated(categoryId: number, currentId: number) {
  try {
    const result = await productsService.getAll({ category_id: categoryId, limit: 5 });
    return result.items.filter((p) => p.id !== currentId).slice(0, 4);
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  return {
    title: product?.name ?? "Mahsulot topilmadi",
    description: product?.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const numId = Number(id);
  if (isNaN(numId)) notFound();

  const product = await getProduct(numId);
  if (!product) notFound();

  const [reviewsData, related] = await Promise.all([
    getReviews(product.id),
    product.category ? getRelated(product.category.id, product.id) : [],
  ]);

  const { reviews, avg_rating } = reviewsData;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-500">
        <Link href="/" className="hover:text-zinc-900">Bosh sahifa</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-zinc-900">Mahsulotlar</Link>
        <span>/</span>
        <span className="font-medium text-zinc-900 truncate max-w-xs">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Visual placeholder */}
        <div className="flex aspect-square items-center justify-center rounded-2xl border border-zinc-200 bg-linear-to-br from-indigo-50 to-purple-100">
          <div className="flex flex-col items-center gap-4 text-indigo-300">
            <svg className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.8} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10" />
            </svg>
            <span className="text-base font-medium">Adax</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          {product.category && <Badge>{product.category.name}</Badge>}
          <h1 className="mt-3 text-3xl font-bold text-zinc-900">{product.name}</h1>

          {/* Rating */}
          {avg_rating != null && (
            <div className="mt-3 flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className={`h-4 w-4 ${star <= Math.round(avg_rating) ? "text-amber-400" : "text-zinc-300"}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-zinc-500">
                {avg_rating.toFixed(1)} ({reviews.length} ta sharh)
              </span>
            </div>
          )}

          {product.description && (
            <p className="mt-4 text-zinc-600 leading-relaxed">{product.description}</p>
          )}

          {/* Attributes */}
          {product.attributes && Object.keys(product.attributes).length > 0 && (
            <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <h3 className="mb-3 text-sm font-semibold text-zinc-700">Xususiyatlar</h3>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-2">
                {Object.entries(product.attributes).map(([key, val]) => (
                  <div key={key}>
                    <dt className="text-xs text-zinc-500 capitalize">{key}</dt>
                    <dd className="text-sm font-medium text-zinc-800">{String(val)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button className="flex-1 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors">
              Savatchaga qoshish
            </button>
            <button className="flex-1 rounded-xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors">
              Keyinroq
            </button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16">
        <h2 className="text-xl font-bold text-zinc-900">
          Mijoz sharhlari ({reviews.length})
        </h2>

        {reviews.length === 0 ? (
          <p className="mt-4 text-sm text-zinc-500">Hali sharh yoq. Birinchi boling!</p>
        ) : (
          <div className="mt-6 space-y-4">
            {reviews.map((review: Review) => (
              <div key={review.id} className="rounded-xl border border-zinc-200 bg-white p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">{review.user?.full_name ?? "Anonim"}</p>
                    <div className="mt-1 flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} className={`h-3.5 w-3.5 ${star <= review.rating ? "text-amber-400" : "text-zinc-200"}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <time className="text-xs text-zinc-400">
                    {new Date(review.created_at).toLocaleDateString("uz-UZ")}
                  </time>
                </div>
                <p className="mt-3 text-sm text-zinc-600">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold text-zinc-900">Oxshash mahsulotlar</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
