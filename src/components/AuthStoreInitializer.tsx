"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

export default function AuthStoreInitializer() {
  const initialize = useAuthStore((s) => s.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return null;
}
