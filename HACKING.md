# Adax Client — O'zgartirish Qo'llanmasi

> Bu fayl loyihani o'zgartirmoqchi bo'lganlar uchun amaliy yo'riqnoma.

---

## Loyihani ishga tushirish

```bash
cd client-adax/app
npm install
npm run dev        # http://localhost:3000
```

API manzilini `.env.local` faylida sozlang:

```env
NEXT_PUBLIC_API_URL=http://localhost:9000/api/v1
```

---

## Fayl strukturasi (qayerda nima bor)

```
app/
├── app/                    ← Sahifalar (Next.js App Router)
│   ├── page.tsx            ← Bosh sahifa
│   ├── layout.tsx          ← Umumiy layout (Navbar + Footer)
│   ├── products/
│   │   ├── page.tsx        ← Mahsulotlar ro'yxati (filter, qidiruv)
│   │   └── [id]/page.tsx   ← Mahsulot tafsiloti + sharhlar
│   ├── categories/page.tsx ← Kategoriyalar
│   ├── services/page.tsx   ← Xizmat markazlari
│   ├── login/page.tsx      ← Kirish (telefon + OTP)
│   ├── register/page.tsx   ← Ro'yxatdan o'tish
│   └── admin/page.tsx      ← Admin paneli (himoyalangan)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      ← Navigatsiya paneli
│   │   └── Footer.tsx      ← Pastki qism
│   ├── products/
│   │   ├── ProductCard.tsx ← Mahsulot kartochkasi
│   │   └── ProductGrid.tsx ← Mahsulotlar to'ri + skeleton
│   └── ui/
│       ├── Button.tsx      ← Tugma (variant: primary/outline/ghost/danger)
│       ├── Input.tsx       ← Matn kiritish
│       ├── Badge.tsx       ← Nishon/yorliq
│       └── Card.tsx        ← Karta
│
├── services/               ← API so'rovlari
│   ├── products.service.ts
│   ├── categories.service.ts
│   ├── reviews.service.ts
│   ├── auth.service.ts
│   └── admin.service.ts
│
├── types/index.ts          ← TypeScript interfeyslari
├── store/auth.ts           ← Zustand (foydalanuvchi holati)
└── lib/api.ts              ← Axios konfiguratsiyasi
```

---

## Tez-tez o'zgartirishlar

### 1. Matn/tarjima o'zgartirish

Har bir sahifadagi matnlar bevosita `.tsx` fayllarida yozilgan.  
Masalan, bosh sahifa (`app/page.tsx`) da `"Xarid qiling"` kabi matnlarni topib almashtiring.

Navbar havolalari — `components/layout/Navbar.tsx` faylida:

```tsx
const navLinks = [
  { href: "/", label: "Bosh sahifa" },       // ← shu yerda o'zgartiring
  { href: "/products", label: "Mahsulotlar" },
  ...
];
```

---

### 2. Ranglarni o'zgartirish

Loyiha **indigo** asosiy rang sifatida ishlatadi.  
Rangni o'zgartirish uchun `indigo` so'zini topib o'z ranginizga almashtiring.

Tailwind v4 da gradient sintaksisi:

```tsx
// To'g'ri ✅
className="bg-linear-to-br from-indigo-500 to-purple-600"

// Noto'g'ri ❌ (Tailwind v3 sintaksisi — ishlamaydi)
className="bg-gradient-to-br from-indigo-500 to-purple-600"
```

---

### 3. Yangi sahifa qo'shish

`app/` papkasiga yangi papka yarating:

```
app/
└── app/
    └── yangi-sahifa/
        └── page.tsx     ← /yangi-sahifa manzilida ochiladi
```

`page.tsx` minimal shablon:

```tsx
export default function YangiSahifa() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-zinc-900">Sarlavha</h1>
      {/* Tarkib shu yerga */}
    </div>
  );
}
```

Navbarga havola qo'shish uchun `components/layout/Navbar.tsx` dagi `navLinks` arrayiga qo'shing.

---

### 4. Yangi API xizmati qo'shish

`services/` papkasida yangi fayl yarating, masalan `orders.service.ts`:

```ts
import { api } from "@/lib/api";
import { Order } from "@/types";

export const ordersService = {
  getAll: () => api.get<Order[]>("/orders").then((r) => r.data),
  getById: (id: number) => api.get<Order>(`/orders/${id}`).then((r) => r.data),
};
```

Keyin `types/index.ts` ga `Order` interfeysini qo'shing.

---

### 5. Yangi TypeScript tipi qo'shish

`types/index.ts` faylini oching va yangi interfeys qo'shing:

```ts
export interface Order {
  id: number;
  user_id: number;
  total: number;
  status: "pending" | "shipped" | "delivered";
  created_at: string;
}
```

---

### 6. Foydalanuvchi holati (auth) bilan ishlash

Istalgan komponentda foydalanuvchini olish:

```tsx
"use client";
import { useAuthStore } from "@/store/auth";

export default function MeningSahifam() {
  const { user, token } = useAuthStore();
  // user: { id, full_name, phone, role } yoki null
}
```

---

### 7. Tugma variantlari

```tsx
<Button variant="primary">Asosiy</Button>    // ko'k
<Button variant="outline">Chiziqli</Button>  // bordyur
<Button variant="ghost">Shaffof</Button>     // fonsiz
<Button variant="danger">Xavfli</Button>     // qizil
<Button loading>Yuklanmoqda...</Button>      // spinner bilan
<Button size="sm|md|lg">O'lcham</Button>
```

---

### 8. Admin paneliga yangi bo'lim qo'shish

`app/admin/page.tsx` faylini oching. Sahifa tab-asosida ishlaydi.  
`tabs` arrayiga yangi tab qo'shing, keyin `renderTabContent()` funksiyasiga shu tabning kontent komponentini yozing.

---

## Muhim eslatmalar

| Holat | Tavsif |
|-------|--------|
| `"use client"` | Interaktiv komponent (state, event) — sahifa yuqorisiga yozing |
| Server component | `"use client"` yo'q — API ni to'g'ri server tomondan chaqiradi |
| `.env.local` | API manzil — git ga yuklanmaydi, har bir qurilmada alohida yarating |
| Tailwind v4 | `bg-linear-to-*` ishlatiladi, `bg-gradient-to-*` emas |

---

## Xato topilsa

1. Brauzer konsolini tekshiring (`F12 → Console`)
2. Terminal chiqishini ko'ring (`npm run dev`)
3. TypeScript xatolar uchun: `npx tsc --noEmit`
