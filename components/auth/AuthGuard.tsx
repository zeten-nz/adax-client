"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth";

interface AuthGuardProps {
  children: React.ReactNode;
  adminOnly?: boolean;
}

export default function AuthGuard({ children, adminOnly = false }: AuthGuardProps) {
  const { user, token, hydrate } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!token) {
      router.replace("/login");
      return;
    }
    if (adminOnly && user?.role !== "admin") {
      router.replace("/");
    }
  }, [token, user, adminOnly, router]);

  if (!token) return null;
  if (adminOnly && user?.role !== "admin") return null;

  return <>{children}</>;
}
