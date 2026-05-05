import Link from "next/link";
import { categoriesService } from "@/services/categories.service";
import { productsService } from "@/services/products.service";
import { Category, Product } from "@/types";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/products/ProductCard";

async function getHomeData() {
  try {
    const [categoriesResult, productsResult] = await Promise.allSettled([
      categoriesService.getAll(),
      productsService.getAll({ limit: 8 }),
    ]);

    const categories: Category[] =
      categoriesResult.status === "fulfilled" ? categoriesResult.value : [];
    const products: Product[] =
      productsResult.status === "fulfilled" ? productsResult.value.items : [];

    return { categories, products };
  } catch {
    return { categories: [], products: [] };
  }
}

export default async function HomePage() {
  const { categories, products } = await getHomeData();

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-br from-indigo-600 via-indigo-700 to-purple-800 px-4 py-24 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white" />
          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-white" />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-sm font-medium text-white ring-1 ring-white/20">
            🚀 Zamonaviy SaaS bozori
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Xarid qiling{" "}
            <span className="text-indigo-200">Adax</span>da
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-indigo-100">
            Minglab mahsulot va xizmatlarni kashf eting. Stag.uz ning zamonaviy
            muqobili.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-white text-indigo-700 hover:bg-indigo-50 font-semibold shadow-lg">
                Mahsulotlarni korish
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" className="border border-white/50 bg-transparent text-white hover:bg-white/10">
                Royxatdan otish
              </Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8">
            {[
              { label: "Mahsulotlar", value: "10K+" },
              { label: "Sotuvchilar", value: "500+" },
              { label: "Kategoriyalar", value: "50+" },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-sm text-indigo-200">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { icon: "🔒", text: "Xavfsiz to'lov" },
              { icon: "🚚", text: "Tez yetkazib berish" },
              { icon: "⭐", text: "Tasdiqlangan sharhlar" },
              { icon: "💬", text: "24/7 qo'llab-quvvatlash" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-3 rounded-lg px-3 py-2">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xl">{icon}</span>
                <span className="text-sm font-medium text-zinc-700">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900">Kategoriyalar boyicha xarid qiling</h2>
              <p className="mt-1 text-sm text-zinc-500">Kerakli narsangizni toping</p>
            </div>
            <Link href="/categories" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
              Hammasini korish →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.id}
                href={`/products?category_id=${category.id}`}
                className="group flex flex-col items-center rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:border-indigo-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br from-indigo-100 to-purple-100 text-3xl transition-transform group-hover:scale-110">
                  📦
                </div>
                <span className="mt-3 text-center text-xs font-semibold text-zinc-700 group-hover:text-indigo-600 transition-colors leading-tight">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {products.length > 0 && (
        <section className="bg-zinc-50 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-zinc-900">Tanlangan mahsulotlar</h2>
                <p className="mt-1 text-sm text-zinc-500">Eng kop sotilganlar</p>
              </div>
              <Link href="/products" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                Hammasini korish →
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-zinc-900">Sotishni boshlashga tayyormisiz?</h2>
          <p className="mt-4 text-zinc-500">
            Adaxda minglab xaridorlar bilan boglaning. Bugun bepul hisob oching.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/register">
              <Button size="lg" variant="primary">Bepul hisob ochish</Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline">Xizmat markazlari</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
