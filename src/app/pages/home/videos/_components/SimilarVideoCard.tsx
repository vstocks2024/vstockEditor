"use client";
import React, { memo } from 'react';
import { createClient } from '@/utils/supabase/client';
import useVideosData from '@/context/videos/useVideosData';
import useVideoModal from '@/context/videos/useVideoModal';
type SimilarVideoCardPropsType={
    videoId:string;
    videoPath:string;
}

const SimilarVideoCard=({props}:{props:SimilarVideoCardPropsType})=>{

  const {videos}= useVideosData();
  const {setSelectedVideo}=useVideoModal();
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
        <>
      <video
      onClick={handleClickSimilarVideo}
      muted
      autoPlay
      className="w-[400px]  aspect-auto rounded-[20px]  justify-self-center cursor-pointer"
      src={publicUrl}
    />
        </>
      )
}

export default memo(SimilarVideoCard)