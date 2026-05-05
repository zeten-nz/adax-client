import api from "@/lib/api";
import { AuthTokens, LoginPayload, RegisterPayload, VerifyPayload } from "@/types";

export const authService = {
  /** Step 1 – register (creates user if new, sends OTP) */
  register: async (payload: RegisterPayload): Promise<void> => {
    await api.post("/auth/register", payload);
  },

  /** Step 1 – login (sends OTP to existing user) */
  login: async (payload: LoginPayload): Promise<void> => {
    await api.post("/auth/login", payload);
  },

  /** Step 2 – verify OTP, receive tokens */
  verify: async (payload: VerifyPayload): Promise<AuthTokens> => {
    const { data } = await api.post<{ data: AuthTokens; message: string }>(
      "/auth/verify",
      payload
    );
    return data.data;
  },

  /** [DEV ONLY] Fetch OTP without SMS */
  getDevOtp: async (phone: string): Promise<string | null> => {
    const { data } = await api.get<{ data: { code: string } | null; message: string }>(
      `/auth/dev-otp/${encodeURIComponent(phone)}`
    );
    return data.data?.code ?? null;
  },
};
