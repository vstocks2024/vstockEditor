"use client";
import VideoFilters from "./VideoFilters";
import VideoModal from "./VideoModal";
import { memo } from "react";
import VideosData from "./VideosData";
import useVideoFilter from "@/context/videos/useVideoFilter";

const VideosGrid = () => {
  const { openVideoFilter } = useVideoFilter();
  return (
    <div className={`${openVideoFilter ? "md:grid md:grid-cols-[300px_1fr] md:gap-2":""}  mx-[30px] lg:mx-[120px] 2xl:mx-auto 2xl:max-w-[1440px]`}>
      <VideoFilters />
      <VideosData/>
      <VideoModal />
    </div>
  );
};

export default memo(VideosGrid);
