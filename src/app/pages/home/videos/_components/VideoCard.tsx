"use client";
import { memo, useEffect, useRef ,use, Suspense,useState } from "react";
import { createClient } from "../../../../../utils/supabase/client";
import useVideoModal from "../../../../../context/videos/useVideoModal";
import LoadingVideo from "./LoadingVideo";
import { formatTimeToMinSec } from "@/utils";

async function fetchPublicUrl(url:string){
  const supabase = createClient();
  const { data :{publicUrl} } =  supabase.storage
    .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
    .getPublicUrl(`${url}`);
  return publicUrl;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const  VideoCard=({ card }:{card:any})=>{
  return (<Suspense  fallback={<LoadingVideo/>}>
     <Video cardData={card}/>
  </Suspense>)
}


// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Video = ({ cardData }: { cardData: any }) => {
  const { setOpenVideoModal, setSelectedVideo, setSelectedVideoUrl } =useVideoModal();
  const videoRef = useRef<HTMLVideoElement>(null);
  const publicUrl = use(fetchPublicUrl(cardData.path));
  // const [formatedVideoLength, setFormatedVideoLength] =useState("00:00");
  function handleVideoCardClick() {
    console.log(cardData);
    setSelectedVideo(cardData);
    setSelectedVideoUrl(publicUrl);
    setOpenVideoModal(true);
  }

  function handleMouseOverVideo(){
videoRef.current?.play();
  }

  function handleMouseOutVideo(){
videoRef.current?.pause();
  }

  useEffect(() => {
    const currentRef=videoRef.current;
    if (currentRef) {
      // currentRef.addEventListener("click", handleVideoCardClick);
      currentRef.addEventListener("mouseover", handleMouseOverVideo);
      currentRef.addEventListener("mouseout", handleMouseOutVideo);
    }
    return () => {
      if (currentRef) {
        // currentRef.removeEventListener("click", handleVideoCardClick);
        currentRef.removeEventListener("mouseover", handleMouseOverVideo);
        currentRef.removeEventListener("mouseout", handleMouseOutVideo);
      }
    };
  }, []);

  return (
    <div className="rounded-[20px] bg-transparent  flex flex-col items-center justify-start relative">
      {/* <div className="bg-transparent text-white py-1 absolute  text-sm bottom-2 left-2">
        <strong>  {formatedVideoLength}</strong>
          </div> */}
    <video
          //   onLoadedData={() => {
          //   const videoLength = videoRef.current?.duration ?? 0;
          //   setFormatedVideoLength(formatTimeToMinSec(videoLength));
            
          // }}
      onClick={handleVideoCardClick}
      ref={videoRef}
      muted
      autoPlay={true}
      className="w-[400px]  aspect-auto rounded-[20px]  justify-self-center cursor-pointer"
      src={publicUrl}
      preload="none"
    />
    </div>
  );
};

export default memo(VideoCard);
