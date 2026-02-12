"use client";
import { memo, useEffect, useRef, useState } from "react";
import useVideoModal from "../../../../../context/videos/useVideoModal";
import { formatTimeToMinSec } from "@/utils";
import supabase from "@/utils/supabase/supabaseBrowserClient";
import LoadingVideo from "./LoadingVideo";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const VideoCard = ({ card }: { card: any }) => {

  const [publicUrl, setPublicUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    try {
      const fetchPublicUrl = async () => {
        // if(Math.random()>0.2) throw new Error("Random error for testing error boundary in VideoCard");
        const { data: { publicUrl } } = supabase.storage
          .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
          .getPublicUrl(`${card.path}`);
        await new Promise((resolve) => setTimeout(resolve, 500));
        setPublicUrl(publicUrl ?? undefined);
      };
      fetchPublicUrl();
    } catch (error) {
      console.error("Error fetching public URL:", error);
    }
  }, [card.path]);
  const { setOpenVideoModal, setSelectedVideo, setSelectedVideoUrl } = useVideoModal();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [formatedVideoLength, setFormatedVideoLength] = useState("00:00");
  function handleVideoCardClick() {
    setSelectedVideo(card);
    setSelectedVideoUrl(publicUrl);
    setOpenVideoModal(true);
  }

  function handleMouseOverVideo() {
    videoRef.current?.play();
  }

  function handleMouseOutVideo() {
    videoRef.current?.pause();
  }

  // useEffect(() => {
  //   const currentRef = videoRef.current;
  //   if (currentRef) {
  //     // currentRef.addEventListener("click", handleVideoCardClick);
  //     currentRef.addEventListener("mouseover", handleMouseOverVideo);
  //     currentRef.addEventListener("mouseout", handleMouseOutVideo);
  //   }
  //   return () => {
  //     if (currentRef) {
  //       // currentRef.removeEventListener("click", handleVideoCardClick);
  //       currentRef.removeEventListener("mouseover", handleMouseOverVideo);
  //       currentRef.removeEventListener("mouseout", handleMouseOutVideo);
  //     }
  //   };
  // }, []);

  if (publicUrl === undefined) return (<LoadingVideo />);
  const license = (card?.license ?? "free").toString().toLowerCase();
  const badgeClass = license === "premium" ? "bg-amber-600 text-white" : "bg-emerald-600 text-white";

  return (
    <div className="relative flex flex-col items-center justify-start group">
      <span className={`absolute top-2 left-2 z-10 text-xs px-2.5 py-1 rounded-full font-semibold shadow ${badgeClass}`}>
        {license === "premium" ? "Premium" : "Free"}
      </span>
      <span className="absolute bottom-2 left-2 z-10 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded">
        {formatedVideoLength}
      </span>
      <video
        onLoadedData={() => {
          const videoLength = videoRef.current?.duration ?? 0;
          setFormatedVideoLength(formatTimeToMinSec(videoLength));
        }}
        className="w-full max-w-[400px] aspect-auto rounded-xl border border-[var(--color-border)] shadow-[var(--shadow-card)] cursor-pointer transition hover:shadow-[var(--shadow-card-hover)] hover:border-[var(--color-accent)]/50"
        onClick={handleVideoCardClick}
        onMouseOut={handleMouseOutVideo}
        onMouseOver={handleMouseOverVideo}
        ref={videoRef}
        muted
        preload="metadata"
      >
        <source src={publicUrl} type="video/mp4" />
      </video>
    </div>
  );
};

export default memo(VideoCard);
