"use client";
import useVideosData from "@/context/videos/useVideosData";
import useVideoModal from "@/context/videos/useVideoModal";
import React, { memo } from "react";
import { FaChevronRight } from "react-icons/fa";

const VideoModalNextBtn = () => {
  const {videos}=useVideosData();
  const {selectedVideo,setSelectedVideo,setIsPlaying}=useVideoModal();
  function handleModalNextClick() {
    const index = videos.indexOf(selectedVideo);
    const lastIndex = videos.length-1;
    if (index >= 0 && index <= lastIndex) {
         setSelectedVideo(videos.at(index+1));
         setIsPlaying(false);
    }
  }

  return (
    <button
      onClick={handleModalNextClick}
      className={` ${
        videos.indexOf(selectedVideo)===videos.length -1 ? "hidden" : "md:flex"
      }   absolute p-2 hidden md:flex cursor-pointer rounded-full bg-none hover:bg-white/15  top-1/2 -translate-y-1/2  -right-16 `}
    >
      <FaChevronRight className={`${videos.indexOf(selectedVideo)===videos.length-1 ? "hidden" : "flex"}`} size={30} fill="#EEE" />
    </button>
  );
};

export default memo(VideoModalNextBtn);
