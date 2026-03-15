"use client";
import { useAuthStore } from "@/store/authStore";

export const LoggedInAdminContextProvider = ({ children }) => children;

export default function useLoggedInAdmin() {
  const user = useAuthStore((s) => s.user);
  const isAdmin = useAuthStore((s) => s.isAdmin);
  return { loggedInAdmin: isAdmin ? user : null, setLoggedInAdmin: () => {} };
}
