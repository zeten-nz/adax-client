import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
                <span className="text-sm font-bold text-white">A</span>
              </div>
              <span className="text-lg font-bold text-zinc-900">Adax</span>
            </div>
            <p className="mt-3 text-sm text-zinc-500">
              Mahsulot va xizmatlar uchun zamonaviy bozor platformasi.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900">Bozor</h3>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/products", label: "Mahsulotlar" },
                { href: "/categories", label: "Kategoriyalar" },
                { href: "/services", label: "Xizmat markazlari" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900">Hisob</h3>
            <ul className="mt-3 space-y-2">
              {[
                { href: "/login", label: "Kirish" },
                { href: "/register", label: "Ro'yxatdan o'tish" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900">Kompaniya</h3>
            <ul className="mt-3 space-y-2">
              {["Biz haqimizda", "Blog", "Karyera", "Aloqa"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-zinc-400 cursor-not-allowed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-200 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-400">
            &copy; {new Date().getFullYear()} Adax. All rights reserved.
          </p>
          <p className="text-xs text-zinc-400">Next.js va NestJS asosida qurilgan</p>
        </div>
      </div>
    </footer>
  );
}
