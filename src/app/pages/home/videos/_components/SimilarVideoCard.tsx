"use client";
import React, { memo, useState, useRef, useEffect } from 'react';
import supabase from '@/utils/supabase/supabaseBrowserClient';
import useVideosData from '@/context/videos/useVideosData';
import useVideoModal from '@/context/videos/useVideoModal';
import LoadingVideo from './LoadingVideo';
import { formatTimeToMinSec } from "@/utils";
type SimilarVideoCardPropsType = {
  videoId: string;
  videoPath: string;
}

const SimilarVideoCard = ({ props }: { props: SimilarVideoCardPropsType }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { videos } = useVideosData();
  const { setSelectedVideo } = useVideoModal();
  const [publicUrl, setPublicUrl] = useState<string | undefined>(undefined);
  const [formatedVideoLength, setFormatedVideoLength] = useState("00:00");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = videos.find((obj: any) => obj.video_id === props.videoId);
  const license = (result?.license ?? "free").toString().toLowerCase();
  const badgeClass = license === "premium" ? "bg-amber-600 text-white" : "bg-emerald-600 text-white";

  function handleClickSimilarVideo() {
    setSelectedVideo(result)
  }

  function handleMouseOverVideo() {
    videoRef.current?.play();
  }

  function handleMouseOutVideo() {
    videoRef.current?.pause();
  }

  useEffect(() => {
    // const currentRef = videoRef.current;
    // if (currentRef) {
    // currentRef.addEventListener("click", handleVideoCardClick);
    //   currentRef.addEventListener("mouseover", handleMouseOverVideo);
    //   currentRef.addEventListener("mouseout", handleMouseOutVideo);
    // }

    const fetchPublicUrl = () => {
      const { data: { publicUrl } } = supabase.storage
        .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
        .getPublicUrl(`${props.videoPath}`);
      setPublicUrl(publicUrl ?? undefined);
    };
    fetchPublicUrl();
    // return () => {
    // if (currentRef) {
    // currentRef.removeEventListener("click", handleVideoCardClick);
    //     currentRef.removeEventListener("mouseover", handleMouseOverVideo);
    //     currentRef.removeEventListener("mouseout", handleMouseOutVideo);
    //   }
    // };
  }, [props.videoPath]);









  if (publicUrl === undefined) return (<LoadingVideo />);

  return (
    <div className="rounded-[20px] bg-transparent  flex flex-col items-center justify-start relative">
      <span className={`absolute top-2 left-2 text-xs px-2 py-0.5 rounded-full font-semibold ${badgeClass}`}>{license === "premium" ? "Premium" : "Free"}</span>
      <div className="bg-transparent text-white py-1 absolute  text-sm bottom-2 left-2">
        <strong>  {formatedVideoLength}</strong>
      </div>
      <video
        onLoadedData={() => {
          const videoLength = videoRef.current?.duration ?? 0;
          setFormatedVideoLength(formatTimeToMinSec(videoLength));
        }}
        ref={videoRef}
        onClick={handleClickSimilarVideo}
        onMouseOver={handleMouseOverVideo}
        onMouseOut={handleMouseOutVideo}
        muted
        className="w-[400px]  aspect-auto rounded-[20px]  justify-self-center cursor-pointer"
        src={publicUrl}
        preload="metadata"
      />
    </div>
  )
}

export default memo(SimilarVideoCard)