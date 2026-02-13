"use client";
import useVideosData from "../../../../../context/videos/useVideosData";
import VideoCard from "./VideoCard";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import useVideoFilter from "@/context/videos/useVideoFilter";
import LoadingVideo from "./LoadingVideo";

const VideosData = () => {
  const { videos, loading } = useVideosData();
  const { openVideoFilter } = useVideoFilter();

  const breakpoints = openVideoFilter
    ? {
        320: 1,
        896: 2,
        1536: 3,
        1920: 4,
      }
    : {
        320: 1,
        500: 2,
        896: 3,
        1664: 4,
        1920: 5,
      };

  const columnsCount = openVideoFilter ? 4 : 5;

  const skeletonCount = openVideoFilter ? 8 : 12;

  return (
    <ResponsiveMasonry columnsCountBreakPoints={breakpoints}>
      <Masonry columnsCount={columnsCount}>
        {loading
          ? Array.from({ length: skeletonCount }).map((_, idx) => (
              <LoadingVideo key={idx} />
            ))
          : // eslint-disable-next-line @typescript-eslint/no-explicit-any
            videos &&
            videos.map((item: unknown) => (
              <VideoCard key={item.video_id} card={item} />
            ))}
      </Masonry>
    </ResponsiveMasonry>
  );
};

export default VideosData;
