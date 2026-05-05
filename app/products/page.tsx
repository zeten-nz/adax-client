"use client";

import { use, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Category, Product } from "@/types";
import { productsService } from "@/services/products.service";
import { categoriesService } from "@/services/categories.service";
import ProductGrid from "@/components/products/ProductGrid";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

interface Props {
  searchParams: Promise<{ category_id?: string; search?: string; page?: string }>;
}

export default function ProductsPage({ searchParams }: Props) {
  const params = use(searchParams);
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(params.search || "");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | undefined>(
    params.category_id ? Number(params.category_id) : undefined
  );
  const [page, setPage] = useState(Number(params.page) || 1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const limit = 12;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const result = await productsService.getAll({
        category_id: selectedCategoryId,
        search: search || undefined,
        page,
        limit,
      });
      setProducts(result.items);
      setTotal(result.total);
      setTotalPages(result.pages);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [selectedCategoryId, search, page]);

  useEffect(() => {
    categoriesService.getAll().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateUrl = (catId: number | undefined, q: string, p: number) => {
    const urlParams = new URLSearchParams();
    if (catId) urlParams.set("category_id", String(catId));
    if (q) urlParams.set("search", q);
    if (p > 1) urlParams.set("page", String(p));
    router.push(`/products?${urlParams.toString()}`, { scroll: false });
  };

  const handleCategoryChange = (id: number | undefined) => {
    const next = selectedCategoryId === id ? undefined : id;
    setSelectedCategoryId(next);
    setPage(1);
    updateUrl(next, search, 1);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    updateUrl(selectedCategoryId, search, 1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900">Mahsulotlar</h1>
        <p className="mt-1 text-sm text-zinc-500">
          {total > 0 ? `${total} ta mahsulot` : "Katalogni ko'ring"}
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full shrink-0 lg:w-56">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <Input
              placeholder="Qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" variant="primary" size="md">
              Qidir
            </Button>
          </form>

          {categories.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Kategoriyalar
              </h3>
              <ul className="space-y-1">
                <li>
                  <button
                    onClick={() => handleCategoryChange(undefined)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${!selectedCategoryId ? "bg-indigo-600 text-white" : "text-zinc-700 hover:bg-zinc-100"}`}
                  >
                    Barcha kategoriyalar
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${selectedCategoryId === cat.id ? "bg-indigo-600 text-white" : "text-zinc-700 hover:bg-zinc-100"}`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          <ProductGrid products={products} loading={loading} />

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => {
                  const next = page - 1;
                  setPage(next);
                  updateUrl(selectedCategoryId, search, next);
                }}
              >
                Oldingi
              </Button>
              <span className="text-sm text-zinc-600">
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => {
                  const next = page + 1;
                  setPage(next);
                  updateUrl(selectedCategoryId, search, next);
                }}
              >
                Keyingi
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
