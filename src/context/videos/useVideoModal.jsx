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

const VideoModalContext = createContext();

export const VideoModalContextProvider = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams.toString());

  const [openVideoModal, setOpenVideoModal] = useState(false);
  const [sizeVideoModal, setSizeVideoModal] = useState("6xl");

  // ✅ IMPORTANT: use null instead of {}
  const [selectedVideo, setSelectedVideo] = useState(null);

  const [selectedVideoUrl, setSelectedVideoUrl] = useState(null);
  const [like, setLike] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  /* ------------ SIZE HANDLER ------------ */

  function handleVideoModalSize() {
    if (typeof window === "undefined") return;

    const w = window.innerWidth;

    if (w <= 640) setSizeVideoModal("md");
    else if (w <= 768) setSizeVideoModal("lg");
    else if (w <= 896) setSizeVideoModal("2xl");
    else if (w <= 1024) setSizeVideoModal("3xl");
    else if (w <= 1152) setSizeVideoModal("4xl");
    else if (w <= 1280) setSizeVideoModal("5xl");
    else if (w <= 1440) setSizeVideoModal("6xl");
    else setSizeVideoModal("7xl");
  }

  useLayoutEffect(() => {
    handleVideoModalSize();
    window.addEventListener("resize", handleVideoModalSize);
    return () => window.removeEventListener("resize", handleVideoModalSize);
  }, []);

  /* ------------ LOAD VIDEO URL SAFELY ------------ */

  useEffect(() => {
    const path = selectedVideo?.path;

    // ✅ prevents Supabase crash
    if (!path || typeof path !== "string") {
      setSelectedVideoUrl(null);
      return;
    }

    const { data } = supabase.storage
      .from(process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME)
      .getPublicUrl(path);

    setSelectedVideoUrl(data.publicUrl);
  }, [selectedVideo?.path]);

  /* ------------ RESET WHEN CLOSED ------------ */

  useEffect(() => {
    if (!openVideoModal) {
      setSelectedVideo(null);
      setSelectedVideoUrl(null);
      setLike(false);
      setIsPlaying(false);
    }
  }, [openVideoModal]);

  /* ------------ CONTEXT ------------ */

  const exposed = {
    selectedVideoUrl,
    setSelectedVideoUrl,
    openVideoModal,
    setOpenVideoModal,
    sizeVideoModal,
    selectedVideo,
    setSelectedVideo,
    like,
    setLike,
    isPlaying,
    setIsPlaying,
  };

  return (
    <VideoModalContext.Provider value={exposed}>
      {children}
    </VideoModalContext.Provider>
  );
};

export default function useVideoModal() {
  return useContext(VideoModalContext);
}