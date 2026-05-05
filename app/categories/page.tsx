import Link from "next/link";
import { categoriesService } from "@/services/categories.service";
import { Category } from "@/types";

export const metadata = {
  title: "Kategoriyalar",
  description: "Adaxdagi barcha mahsulot kategoriyalari",
};

async function getCategories(): Promise<Category[]> {
  try {
    return await categoriesService.getAll();
  } catch {
    return [];
  }
}

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-zinc-900">Barcha kategoriyalar</h1>
        <p className="mt-2 text-zinc-500">Kategoriya boyicha mahsulotlarni koring</p>
      </div>

      {categories.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-center">
          <p className="text-zinc-500">Kategoriyalar hali yoq.</p>
          <Link href="/products" className="mt-4 text-sm font-medium text-indigo-600 hover:text-indigo-700">
            Barcha mahsulotlarni korish →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category_id=${category.id}`}
              className="group flex flex-col items-center rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-3xl group-hover:bg-indigo-200 transition-colors">
                📦
              </div>
              <h3 className="mt-3 text-center text-sm font-semibold text-zinc-800 group-hover:text-indigo-600 transition-colors">
                {category.name}
              </h3>
              <span className="mt-3 text-xs font-medium text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                Korish →
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
