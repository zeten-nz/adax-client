"use client";

import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import AuthGuard from "@/components/auth/AuthGuard";
import { productsService } from "@/services/products.service";
import { categoriesService } from "@/services/categories.service";
import { adminService } from "@/services/admin.service";
import { Category, CreateCategoryPayload, CreateProductPayload, Product } from "@/types";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import { AxiosError } from "axios";

type Tab = "dashboard" | "products" | "categories";

export default function AdminPage() {
  return (
    <AuthGuard adminOnly>
      <AdminDashboard />
    </AuthGuard>
  );
}

function AdminDashboard() {
  const [tab, setTab] = useState<Tab>("dashboard");

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "products", label: "Mahsulotlar", icon: "📦" },
    { id: "categories", label: "Kategoriyalar", icon: "🏷️" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900">Admin Panel</h1>
        <p className="mt-1 text-sm text-zinc-500">Bozorni boshqaring</p>
      </div>

      <div className="mb-8 flex gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1 w-fit">
        {tabs.map(({ id, label, icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${tab === id ? "bg-white text-indigo-700 shadow-sm" : "text-zinc-600 hover:text-zinc-900"}`}
          >
            <span>{icon}</span>
            {label}
          </button>
        ))}
      </div>

      {tab === "dashboard" && <DashboardTab />}
      {tab === "products" && <ProductsTab />}
      {tab === "categories" && <CategoriesTab />}
    </div>
  );
}

function DashboardTab() {
  const [productCount, setProductCount] = useState<number | null>(null);
  const [categoryCount, setCategoryCount] = useState<number | null>(null);

  useEffect(() => {
    productsService.getAll({ limit: 1 }).then((r) => setProductCount(r.total)).catch(() => setProductCount(0));
    categoriesService.getAll().then((c) => setCategoryCount(c.length)).catch(() => setCategoryCount(0));
  }, []);

  const stats = [
    { label: "Jami mahsulotlar", value: productCount ?? "...", icon: "📦", color: "bg-indigo-50 text-indigo-600" },
    { label: "Kategoriyalar", value: categoryCount ?? "...", icon: "🏷️", color: "bg-purple-50 text-purple-600" },
    { label: "Xizmat markazlari", value: 6, icon: "📍", color: "bg-green-50 text-green-600" },
    { label: "Faol foydalanuvchilar", value: "—", icon: "👥", color: "bg-blue-50 text-blue-600" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map(({ label, value, icon, color }) => (
        <Card key={label} className="flex items-center gap-4">
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl ${color}`}>
            {icon}
          </div>
          <div>
            <p className="text-2xl font-bold text-zinc-900">{value}</p>
            <p className="text-xs text-zinc-500">{label}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}

function ProductsTab() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<{ nameUz: string; nameRu: string; nameEn: string; descUz: string; categoryId: string }>();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [p, c] = await Promise.all([productsService.getAll(), categoriesService.getAll()]);
      setProducts(p.items);
      setCategories(c);
    } catch {
      toast.error("Ma'lumotlarni yuklashda xatolik");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const onSubmit = async (data: { nameUz: string; nameRu: string; nameEn: string; descUz: string; categoryId: string }) => {
    const payload: CreateProductPayload = {
      name: { uz: data.nameUz, ru: data.nameRu, en: data.nameEn },
      description: data.descUz ? { uz: data.descUz, ru: data.descUz, en: data.descUz } : undefined,
      category_id: data.categoryId ? Number(data.categoryId) : undefined,
    };
    try {
      await adminService.createProduct(payload);
      toast.success("Mahsulot yaratildi");
      reset();
      setShowForm(false);
      load();
    } catch (err) {
      const e = err as AxiosError<{ message: string }>;
      toast.error(e.response?.data?.message || "Xatolik yuz berdi");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Bu mahsulotni o'chirasizmi?")) return;
    try {
      await adminService.deleteProduct(id);
      toast.success("Mahsulot o'chirildi");
      load();
    } catch {
      toast.error("O'chirishda xatolik");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900">Mahsulotlar ({products.length})</h2>
        <Button variant="primary" size="sm" onClick={() => { setShowForm((v) => !v); reset(); }}>
          {showForm ? "Bekor qilish" : "+ Mahsulot qo'shish"}
        </Button>
      </div>

      {showForm && (
        <Card>
          <h3 className="mb-4 text-base font-semibold text-zinc-900">Yangi mahsulot</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Input label="Nomi (UZ)" placeholder="Telefon" error={errors.nameUz?.message}
                {...register("nameUz", { required: "UZ nomi shart" })} />
              <Input label="Nomi (RU)" placeholder="Телефон" {...register("nameRu")} />
              <Input label="Nomi (EN)" placeholder="Phone" {...register("nameEn")} />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-zinc-700">Kategoriya</label>
                <select className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  {...register("categoryId")}>
                  <option value="">Tanlang</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <Input label="Tavsif (UZ)" placeholder="Mahsulot haqida..." {...register("descUz")} />
            </div>
            <div className="flex gap-3">
              <Button type="submit" variant="primary" size="sm" loading={isSubmitting}>Yaratish</Button>
              <Button type="button" variant="ghost" size="sm" onClick={() => { setShowForm(false); reset(); }}>Bekor</Button>
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <p className="text-sm text-zinc-500">Yuklanmoqda...</p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-zinc-200">
          <table className="min-w-full divide-y divide-zinc-200">
            <thead className="bg-zinc-50">
              <tr>
                {["ID", "Nomi", "Kategoriya", "Sana", "Amal"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 bg-white">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-zinc-50">
                  <td className="px-4 py-3 text-xs text-zinc-400">#{p.id}</td>
                  <td className="px-4 py-3 text-sm font-medium text-zinc-900 max-w-xs truncate">{p.name}</td>
                  <td className="px-4 py-3 text-sm text-zinc-500">{p.category?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-xs text-zinc-400">
                    {new Date(p.created_at).toLocaleDateString("uz-UZ")}
                  </td>
                  <td className="px-4 py-3">
                    <Button variant="danger" size="sm" onClick={() => handleDelete(p.id)}>Ochirish</Button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-zinc-400">Mahsulotlar yoq.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function CategoriesTab() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<{ nameUz: string; nameRu: string; nameEn: string }>();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setCategories(await categoriesService.getAll());
    } catch {
      toast.error("Yuklab bo'lmadi");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const onSubmit = async (data: { nameUz: string; nameRu: string; nameEn: string }) => {
    const payload: CreateCategoryPayload = {
      name: { uz: data.nameUz, ru: data.nameRu || data.nameUz, en: data.nameEn || data.nameUz },
    };
    try {
      await adminService.createCategory(payload);
      toast.success("Kategoriya yaratildi");
      reset();
      setShowForm(false);
      load();
    } catch (err) {
      const e = err as AxiosError<{ message: string }>;
      toast.error(e.response?.data?.message || "Xatolik");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-zinc-900">Kategoriyalar ({categories.length})</h2>
        <Button variant="primary" size="sm" onClick={() => setShowForm((v) => !v)}>
          {showForm ? "Bekor qilish" : "+ Kategoriya qo'shish"}
        </Button>
      </div>

      {showForm && (
        <Card>
          <h3 className="mb-4 text-base font-semibold text-zinc-900">Yangi kategoriya</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Input label="Nomi (UZ)" placeholder="Elektronika" error={errors.nameUz?.message}
                {...register("nameUz", { required: "UZ nomi shart" })} />
              <Input label="Nomi (RU)" placeholder="Электроника" {...register("nameRu")} />
              <Input label="Nomi (EN)" placeholder="Electronics" {...register("nameEn")} />
            </div>
            <Button type="submit" variant="primary" size="sm" loading={isSubmitting}>Yaratish</Button>
          </form>
        </Card>
      )}

      {loading ? (
        <p className="text-sm text-zinc-500">Yuklanmoqda...</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
          {categories.map((cat) => (
            <Card key={cat.id} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 text-lg">
                  📦
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-900">{cat.name}</p>
                  <p className="text-xs text-zinc-400">#{cat.id}</p>
                </div>
              </div>
            </Card>
          ))}
          {categories.length === 0 && (
            <p className="col-span-full py-8 text-center text-sm text-zinc-400">Kategoriyalar yoq.</p>
          )}
        </div>
      )}
    </div>
  );
}
