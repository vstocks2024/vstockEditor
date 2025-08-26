"use client";
import React, { memo ,useState ,useRef } from 'react';
import { createClient } from '@/utils/supabase/client';
import useVideosData from '@/context/videos/useVideosData';
import useVideoModal from '@/context/videos/useVideoModal';
import { formatTimeToMinSec } from "@/utils";
type SimilarVideoCardPropsType={
    videoId:string;
    videoPath:string;
}

const SimilarVideoCard=({props}:{props:SimilarVideoCardPropsType})=>{
const videoRef = useRef<HTMLVideoElement>(null);
  const {videos}= useVideosData();
  const {setSelectedVideo}=useVideoModal();
  const [formatedVideoLength, setFormatedVideoLength] =useState("00:00");
   const supabase=createClient();
   const { data :{publicUrl} } = supabase
  .storage
  .from('vstock.bucket.1')
  .getPublicUrl(`${props.videoPath}`);

  function handleClickSimilarVideo(){
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result = videos.find((obj:any) => obj.video_id === props.videoId);
  // console.log(result);
  setSelectedVideo(result)
  }

    return (
            <div className="rounded-[20px] bg-transparent  flex flex-col items-center justify-start relative">
      <div className="bg-transparent text-white py-1 absolute  text-sm bottom-2 left-2">
        <strong>  {formatedVideoLength}</strong>
          </div> 
      <video
          onLoadedData={() => {
                const videoLength = videoRef.current?.duration ?? 0;
                setFormatedVideoLength(formatTimeToMinSec(videoLength));
              }}
      onClick={handleClickSimilarVideo}
      muted
      autoPlay
      className="w-[400px]  aspect-auto rounded-[20px]  justify-self-center cursor-pointer"
      src={publicUrl}
      preload="none"
    />
        </div>
      )
}

export default memo(SimilarVideoCard)