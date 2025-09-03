"use client";
import useVideosData from "../../../../../context/videos/useVideosData";
import VideoCard from "./VideoCard";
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
          500: 2,
          1024:3,
          1664:4,
          1920:5
        }  }
      >
        <Masonry columnsCount={ openVideoFilter ? 4 : 5}>
        {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
videos && videos.map((item: any) => {
            return (<VideoCard key={item.video_id}  card={item} />) })
        }
            </Masonry>
      </ResponsiveMasonry>
  );
};

export default VideosData;
