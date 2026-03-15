import { create } from "zustand";
import supabase from "@/utils/supabase/supabaseBrowserClient";
import { jwtDecode, JwtPayload } from "jwt-decode";
import type { User } from "@supabase/supabase-js";

interface ExtendedJwt extends JwtPayload {
  user_role?: string;
}

interface AuthState {
  user: User | null;
  isAdmin: boolean;
  initialized: boolean;
  initialize: () => Promise<void>;
  refresh: () => Promise<void>;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAdmin: false,
  initialized: false,

  initialize: async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (user && session) {
        const decoded = jwtDecode<ExtendedJwt>(session.access_token);
        set({
          user,
          isAdmin: decoded.user_role === "admin",
          initialized: true,
        });
      } else {
        set({ user: null, isAdmin: false, initialized: true });
      }
    } catch {
      set({ user: null, isAdmin: false, initialized: true });
    }
  },

  refresh: async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (user && session) {
        const decoded = jwtDecode<ExtendedJwt>(session.access_token);
        set({ user, isAdmin: decoded.user_role === "admin" });
      } else {
        set({ user: null, isAdmin: false });
      }
    } catch {
      set({ user: null, isAdmin: false });
    }
  },

  reset: () => set({ user: null, isAdmin: false, initialized: false }),
}));
