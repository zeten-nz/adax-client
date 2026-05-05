"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { authService } from "@/services/auth.service";
import { usersService } from "@/services/users.service";
import { useAuthStore } from "@/store/auth";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { AxiosError } from "axios";

export default function LoginPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [devOtp, setDevOtp] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const phoneForm = useForm<{ phone: string }>();
  const otpForm = useForm<{ code: string }>();

  const handlePhoneSubmit = async (data: { phone: string }) => {
    setSending(true);
    try {
      await authService.login({ phone: data.phone });
      setPhone(data.phone);
      const code = await authService.getDevOtp(data.phone);
      setDevOtp(code);
      setStep("otp");
      toast.success("OTP yuborildi!");
    } catch (err) {
      const e = err as AxiosError<{ message: string }>;
      toast.error(e.response?.data?.message || "Raqam topilmadi. Avval ro'yxatdan o'ting.");
    } finally {
      setSending(false);
    }
  };

  const handleOtpSubmit = async (data: { code: string }) => {
    try {
      const tokens = await authService.verify({ phone, code: data.code });
      // token'ni avval set qilamiz — getMe() uchun kerak
      localStorage.setItem("adax_token", tokens.access_token);
      localStorage.setItem("adax_refresh", tokens.refresh_token);
      const user = await usersService.getMe();
      setAuth(user, tokens.access_token);
      toast.success(`Xush kelibsiz, ${user.full_name}!`);
      router.push(user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      const e = err as AxiosError<{ message: string }>;
      toast.error(e.response?.data?.message || "Noto'g'ri OTP kodi");
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600">
            <span className="text-lg font-bold text-white">A</span>
          </div>
          <h1 className="mt-6 text-2xl font-bold text-zinc-900">Kirish</h1>
          <p className="mt-2 text-sm text-zinc-500">Adax akkauntingizga kiring</p>
        </div>

        {/* Step indicators */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {(["phone", "otp"] as const).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors ${step === s || (s === "phone" && step === "otp") ? "bg-indigo-600 text-white" : "bg-zinc-200 text-zinc-500"}`}>
                {i + 1}
              </div>
              {i === 0 && <div className={`h-0.5 w-8 transition-colors ${step === "otp" ? "bg-indigo-600" : "bg-zinc-200"}`} />}
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
          {step === "phone" ? (
            <form onSubmit={phoneForm.handleSubmit(handlePhoneSubmit)} className="space-y-5">
              <Input
                label="Telefon raqam"
                type="tel"
                placeholder="+998901234567"
                autoComplete="tel"
                error={phoneForm.formState.errors.phone?.message}
                {...phoneForm.register("phone", {
                  required: "Telefon raqam kiritilishi shart",
                  pattern: { value: /^\+?[0-9]{7,15}$/, message: "Noto'g'ri format" },
                })}
              />
              <Button type="submit" variant="primary" size="lg" loading={sending} className="w-full">
                OTP Yuborish
              </Button>
              <p className="text-center text-sm text-zinc-500">
                Akkaunti yoqmi?{" "}
                <Link href="/register" className="font-medium text-indigo-600 hover:text-indigo-700">
                  Royxatdan oting
                </Link>
              </p>
            </form>
          ) : (
            <form onSubmit={otpForm.handleSubmit(handleOtpSubmit)} className="space-y-5">
              <div className="rounded-lg bg-indigo-50 p-4 text-sm text-indigo-700">
                <strong>{phone}</strong> raqamiga OTP kodi yuborildi
              </div>

              {devOtp && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Dev rejim</p>
                  <p className="mt-1 text-sm text-amber-800">
                    OTP kodi:{" "}
                    <button
                      type="button"
                      className="font-mono font-bold text-amber-900 underline underline-offset-2"
                      onClick={() => otpForm.setValue("code", devOtp)}
                    >
                      {devOtp}
                    </button>
                    {" "}(bosib toldiring)
                  </p>
                </div>
              )}

              <Input
                label="OTP Kodi"
                type="text"
                inputMode="numeric"
                maxLength={4}
                placeholder="0000"
                autoComplete="one-time-code"
                error={otpForm.formState.errors.code?.message}
                {...otpForm.register("code", {
                  required: "OTP kodi kiritilishi shart",
                  minLength: { value: 4, message: "4 xonali kod" },
                  maxLength: { value: 4, message: "4 xonali kod" },
                })}
              />
              <Button type="submit" variant="primary" size="lg" loading={otpForm.formState.isSubmitting} className="w-full">
                Tasdiqlash
              </Button>
              <button
                type="button"
                onClick={() => { setStep("phone"); setDevOtp(null); }}
                className="w-full text-center text-sm text-zinc-500 hover:text-zinc-700"
              >
                ← Orqaga qaytish
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
