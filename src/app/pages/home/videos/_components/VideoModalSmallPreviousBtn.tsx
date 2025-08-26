"use client";
import useVideoModal from "@/context/videos/useVideoModal";
import useVideosData from "@/context/videos/useVideosData";
import React, { memo } from "react";
import { FaChevronLeft } from "react-icons/fa";
const VideoModalSmallPreviousBtn = () => {
  const {videos}=useVideosData();
  const {selectedVideo,setSelectedVideo,setIsPlaying}=useVideoModal();
  function handleModalPrevClick(){
    const index = videos.indexOf(selectedVideo);
    const lastIndex = videos.length-1;
    if (index >= 0 && index <= lastIndex) {
         setSelectedVideo(videos.at(index-1));
         setIsPlaying(false);
    }
  }
  return (
    <button onClick={handleModalPrevClick}  className={`${ videos.indexOf(selectedVideo)===0 ? "md:hidden":"flex"  } absolute  flex md:hidden p-2 cursor-pointer rounded-full bg-none hover:bg-white/25  -bottom-[8.5%] left-2/5   -translate-x-4/5`}>
      <FaChevronLeft className={`${videos.indexOf(selectedVideo)===0 ? "hidden":"flex"}`} size={24} fill="#EEE" />
    </button>
  );
};

export default memo(VideoModalSmallPreviousBtn);
