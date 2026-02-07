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
    <div className="rounded-[20px] bg-transparent  flex flex-col items-center justify-start relative">
      <span className={`absolute top-2 left-2 text-xs px-2 py-0.5 rounded-full font-semibold ${badgeClass}`}>{license === "premium" ? "Premium" : "Free"}</span>
      <div className="bg-transparent text-white py-1 absolute  text-sm bottom-2 left-2">
        <strong> {formatedVideoLength}</strong>
      </div>

      <video
        onLoadedData={() => {
          const videoLength = videoRef.current?.duration ?? 0;
          setFormatedVideoLength(formatTimeToMinSec(videoLength));
        }}
        className="w-[400px]  aspect-auto rounded-[20px]  justify-self-center cursor-pointer"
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
