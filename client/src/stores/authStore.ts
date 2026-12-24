import { create } from "zustand";
import api from "@/lib/api";
import type { Credentials, SignUpValues, User } from "@/types";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthStore = {
  user: User | null;
  status: AuthStatus;
  restoreSession: () => Promise<boolean>;
  login: (values: Credentials) => Promise<User>;
  signup: (values: SignUpValues) => Promise<User>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  status: "loading",
  restoreSession: async () => {
    try {
      const { data } = await api.get<User>("/api/auth/check");
      set({ user: data, status: "authenticated" });
      return true;
    } catch {
      set({ user: null, status: "unauthenticated" });
      return false;
    }
  },
  login: async (values) => {
    const { data } = await api.post<User>("/api/auth/log-in", values);
    set({ user: data, status: "authenticated" });
    return data;
  },
  signup: async (values) => {
    const { data } = await api.post<User>("/api/auth/register", values);
    set({ user: data, status: "authenticated" });
    return data;
  },
  logout: async () => {
    try {
      await api.post("/api/auth/log-out");
    } finally {
      set({ user: null, status: "unauthenticated" });
    }
  },
}));
