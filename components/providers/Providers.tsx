"use client";

import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#18181b",
            color: "#fafafa",
            fontSize: "14px",
            borderRadius: "10px",
          },
          success: {
            iconTheme: { primary: "#6366f1", secondary: "#fafafa" },
          },
          error: {
            iconTheme: { primary: "#ef4444", secondary: "#fafafa" },
          },
        }}
      />
    </>
  );
}
