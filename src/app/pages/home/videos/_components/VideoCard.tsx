"use client";
import { memo, useEffect, useRef } from "react";
import { createClient } from "../../../../../utils/supabase/client";
import useVideoModal from "../../../../../context/videos/useVideoModal";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const VideoCard = ({ card }: { card: any }) => {
  const { setOpenVideoModal, setSelectedVideo, setSelectedVideoUrl } =useVideoModal();
  const videoRef = useRef<HTMLVideoElement>(null);
  const supabase = createClient();
  const {
    data: { publicUrl },
  } = supabase.storage
    .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
    .getPublicUrl(`${card.path}`);

  function handleVideoCardClick() {
    console.log(card);
    setSelectedVideo(card);
    setSelectedVideoUrl(publicUrl);
    setOpenVideoModal(true);
  }

  useEffect(() => {
    const currentRef=videoRef.current;
    if (currentRef) {currentRef.addEventListener("click", handleVideoCardClick);}
    return () => {
      if (currentRef) {
        currentRef.removeEventListener("click", handleVideoCardClick);
      }
    };
  }, []);

  return (
    <video
      ref={videoRef}
      onClick={handleVideoCardClick}
      muted
      autoPlay
      className="w-[400px]  aspect-auto rounded-[20px]  justify-self-center cursor-pointer"
      src={publicUrl}
    />
  );
};

export default memo(VideoCard);
