"use client";
import useVideoModal from "@/context/videos/useVideoModal";
import useVideosData from "@/context/videos/useVideosData";
import React, { memo } from "react";
import { FaChevronLeft } from "react-icons/fa";
const VideoModalPreviousBtn = () => {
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
    <button onClick={handleModalPrevClick}  className={`${ videos.indexOf(selectedVideo)===0 ? "hidden":"flex"  } absolute hidden md:flex p-2 cursor-pointer rounded-full bg-none hover:bg-white/15 top-1/2  -translate-y-1/2  -left-16`}>
      <FaChevronLeft className={`${videos.indexOf(selectedVideo)===0 ? "hidden":"flex"}`} size={30} fill="#EEE" />
    </button>
  );
};

export default memo(VideoModalPreviousBtn);
