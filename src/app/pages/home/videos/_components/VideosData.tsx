"use client";
import { memo } from "react";
import useVideoDataFetcher from "@/hooks/useVideoDataFetcher";
import { useVideoStore } from "@/store/videoStore";
import VideoCard from "./VideoCard";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import LoadingVideo from "./LoadingVideo";

const VideosData = () => {
  useVideoDataFetcher();
  const videos = useVideoStore((s) => s.videos);
  const loading = useVideoStore((s) => s.loading);
  const error = useVideoStore((s) => s.error);
  const openVideoFilter = useVideoStore((s) => s.openVideoFilter);

  const breakpoints = openVideoFilter
    ? { 320: 1, 896: 2, 1536: 3, 1920: 4 }
    : { 320: 1, 500: 2, 896: 3, 1664: 4, 1920: 5 };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <p className="text-red-500 font-medium">Failed to load videos.</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <ResponsiveMasonry columnsCountBreakPoints={breakpoints}>
      <Masonry>
        {loading
          ? Array.from({ length: 12 }).map((_, i) => (
              <LoadingVideo key={`skeleton-${i}`} />
            ))
          : videos.map((item: { video_id: string }) => (
              <VideoCard key={item.video_id} card={item} />
            ))}
      </Masonry>
    </ResponsiveMasonry>
  );
};

export default memo(VideosData);
