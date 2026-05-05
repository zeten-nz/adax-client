import api from "@/lib/api";
import { User } from "@/types";

interface MeResponse {
  data: User;
  message: string;
}

export const usersService = {
  getMe: async (): Promise<User> => {
    const { data } = await api.get<MeResponse>("/users/me");
    return data.data;
  },
};
