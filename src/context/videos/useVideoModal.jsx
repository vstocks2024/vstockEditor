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
  const [selectedVideo, setSelectedVideo] = useState({});
  const [selectedVideoUrl, setSelectedVideoUrl] = useState();
  const [like, setLike] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  function handleVideoModalSize() {
    if (typeof window !== "undefined") {
      if (window.innerWidth <= 640) setSizeVideoModal("md");
      else if (window.innerWidth > 640 && window.innerWidth <= 768)
        setSizeVideoModal("lg");
      else if (window.innerWidth > 768 && window.innerWidth <= 896)
        setSizeVideoModal("2xl");
      else if (window.innerWidth > 896 && window.innerWidth <= 1024)
        setSizeVideoModal("3xl");
      else if (window.innerWidth > 1024 && window.innerWidth <= 1152)
        setSizeVideoModal("4xl");
      else if (window.innerWidth > 1152 && window.innerWidth <= 1280)
        setSizeVideoModal("5xl");
      else if (window.innerWidth > 1280 && window.innerWidth <= 1440)
        setSizeVideoModal("6xl");
      else if (window.innerWidth > 1440) setSizeVideoModal("7xl");
    }
  }

  useLayoutEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("resize", handleVideoModalSize, false);
      return () => {
        window.removeEventListener("resize", handleVideoModalSize, false);
      };
    }
  }, []);

  useEffect(() => {
    if (selectedVideo != {}) {
      const { data :{publicUrl} } = supabase.storage
        .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
        .getPublicUrl(selectedVideo.path);
      setSelectedVideoUrl(publicUrl);
    }
  }, [selectedVideo]);

  useEffect(() => {
    if (openVideoModal === false) {
      setSelectedVideo({});
      setLike(false);
    }
  }, [openVideoModal]);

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
