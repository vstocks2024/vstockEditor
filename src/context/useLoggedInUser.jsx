"use client";
import { useAuthStore } from "@/store/authStore";

export const LoggedInUserContextProvider = ({ children }) => children;

export default function useLoggedInUser() {
  const user = useAuthStore((s) => s.user);
  const isAdmin = useAuthStore((s) => s.isAdmin);
  return { loggedInUser: !isAdmin ? user : null, setLoggedInUser: () => {} };
}
