"use client";
import { memo } from "react";
// import { Suspense } from "react";
import useVideosData from "../../../../../context/videos/useVideosData";
import VideoCard from "./VideoCard";
// import LoadingVideo from "./LoadingVideo";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import useVideoFilter from "@/context/videos/useVideoFilter";
const VideosData = () => {
  const { videos } = useVideosData();
  const { openVideoFilter } = useVideoFilter();

  return (
          <ResponsiveMasonry 
        columnsCountBreakPoints={ openVideoFilter ?  {
           320: 1,
           896: 2,
           1536: 3,
           1920:4
        }  : {
          320: 1,
          896: 2,
          1280: 3,
          1664: 4,
          1920:5
        }  }
      >
        <Masonry columnsCount={ openVideoFilter ? 4 : 5}>
      {/* {Videos &&
        (Videos.length > 0 ? (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          Videos.map((item: any) => {
            return (
              <Suspense key={item.Video_id} fallback={<LoadingVideo />}>
                <VideoCard card={item} />
              </Suspense>
            );
          })
        ) : (
          <></>
        ))} */}
        {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          videos.map((item: any) => {
            return (<VideoCard  key={item.Video_id} card={item} />);
          })
        }
            </Masonry>
      </ResponsiveMasonry>
  );
};

export default memo(VideosData);
