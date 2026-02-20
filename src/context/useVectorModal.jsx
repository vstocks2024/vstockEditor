"use client";

import {
  createContext,
  useContext,
  useState,
  useLayoutEffect,
  useEffect,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import supabase from "@/utils/supabase/supabaseBrowserClient";

const VectorModalContext = createContext();

export const VectorModalContextProvider = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams.toString());

  const [openVectorModal, setOpenVectorModal] = useState(false);
  const [sizeVectorModal, setSizeVectorModal] = useState("6xl");

  // ✅ use NULL instead of {}
  const [selectedVector, setSelectedVector] = useState(null);

  const [selectedVectorUrl, setSelectedVectorUrl] = useState(null);
  const [like, setLike] = useState(false);

  /* ---------------- MODAL SIZE ---------------- */

  function handleVectorModalSize() {
    if (typeof window === "undefined") return;

    const w = window.innerWidth;

    if (w <= 640) setSizeVectorModal("md");
    else if (w <= 768) setSizeVectorModal("lg");
    else if (w <= 896) setSizeVectorModal("2xl");
    else if (w <= 1024) setSizeVectorModal("3xl");
    else if (w <= 1152) setSizeVectorModal("4xl");
    else if (w <= 1280) setSizeVectorModal("5xl");
    else if (w <= 1440) setSizeVectorModal("6xl");
    else setSizeVectorModal("7xl");
  }

  // run once + listen resize
  useLayoutEffect(() => {
    handleVectorModalSize();
    window.addEventListener("resize", handleVectorModalSize);
    return () => window.removeEventListener("resize", handleVectorModalSize);
  }, []);

  /* ---------------- LOAD IMAGE URL ---------------- */

  useEffect(() => {
    const path = selectedVector?.jpeg_path;

    // ✅ prevents crash
    if (!path || typeof path !== "string") {
      setSelectedVectorUrl(null);
      return;
    }

    const { data } = supabase.storage
      .from(process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME)
      .getPublicUrl(path);

    setSelectedVectorUrl(data.publicUrl);
  }, [selectedVector?.jpeg_path]);

  /* ---------------- RESET WHEN MODAL CLOSES ---------------- */

  useEffect(() => {
    if (!openVectorModal) {
      setSelectedVector(null);
      setSelectedVectorUrl(null);
      setLike(false);
    }
  }, [openVectorModal]);

  /* ---------------- CONTEXT ---------------- */

  const exposed = {
    selectedVectorUrl,
    setSelectedVectorUrl,
    openVectorModal,
    setOpenVectorModal,
    sizeVectorModal,
    selectedVector,
    setSelectedVector,
    like,
    setLike,
  };

  return (
    <VectorModalContext.Provider value={exposed}>
      {children}
    </VectorModalContext.Provider>
  );
};

export default function useVectorModal() {
  return useContext(VectorModalContext);
}