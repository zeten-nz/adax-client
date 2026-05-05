"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/auth";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const { user, logout, hydrate } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const navLinks = [
    { href: "/", label: "Bosh sahifa" },
    { href: "/products", label: "Mahsulotlar" },
    { href: "/categories", label: "Kategoriyalar" },
    { href: "/services", label: "Xizmatlar" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
            <span className="text-sm font-bold text-white">A</span>
          </div>
          <span className="text-lg font-bold text-zinc-900">Adax</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={[
                  "text-sm font-medium transition-colors",
                  pathname === href
                    ? "text-indigo-600"
                    : "text-zinc-600 hover:text-zinc-900",
                ].join(" ")}
              >
                {label}
              </Link>
            </li>
          ))}
          {user?.role === "admin" && (
            <li>
              <Link
                href="/admin"
                className={[
                  "text-sm font-medium transition-colors",
                  pathname === "/admin"
                    ? "text-indigo-600"
                    : "text-zinc-600 hover:text-zinc-900",
                ].join(" ")}
              >
                Admin paneli
              </Link>
            </li>
          )}
        </ul>

        {/* Auth actions */}
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm text-zinc-600">
                Salom, <span className="font-medium text-zinc-900">{user.full_name}</span>
              </span>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                Chiqish
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Kirish
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm">
                  Ro'yxatdan o'tish
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1 p-2 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-5 bg-zinc-700 transition-transform ${menuOpen ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-5 bg-zinc-700 transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-5 bg-zinc-700 transition-transform ${menuOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-zinc-100 bg-white px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block text-sm font-medium text-zinc-700 hover:text-indigo-600"
                >
                  {label}
                </Link>
              </li>
            ))}
            {user?.role === "admin" && (
              <li>
                <Link
                  href="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="block text-sm font-medium text-zinc-700 hover:text-indigo-600"
                >
                  Admin paneli
                </Link>
              </li>
            )}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-zinc-100 pt-4">
            {user ? (
              <Button variant="ghost" size="sm" onClick={handleLogout} className="w-full">
                Chiqish ({user.full_name})
              </Button>
            ) : (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">Kirish</Button>
                </Link>
                <Link href="/register" onClick={() => setMenuOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full">Ro'yxatdan o'tish</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
