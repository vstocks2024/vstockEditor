"use client";
import useVideosData from "@/context/videos/useVideosData";
import useVideoModal from "@/context/videos/useVideoModal";
import React, { memo } from "react";
import { FaChevronRight } from "react-icons/fa";

const VideoModalSmallNextBtn = () => {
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
        videos.indexOf(selectedVideo)===videos.length -1 ? "hidden" : "flex"
      }   absolute p-2 md:hidden flex cursor-pointer rounded-full bg-none hover:bg-white/25  -bottom-[8.5%]  right-2/5  translate-x-4/5`}
    >
      <FaChevronRight className={`${videos.indexOf(selectedVideo)===videos.length-1 ? "hidden" : "flex"}`} size={24} fill="#EEE" />
    </button>
  );
};

export default memo(VideoModalSmallNextBtn);
