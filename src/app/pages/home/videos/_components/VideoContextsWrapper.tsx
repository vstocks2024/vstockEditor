import React, { memo } from "react";
import { VideoFilterContextProvider } from "@/context/videos/useVideoFilter";
import CombineFilters from "./CombineFilters";
import VideosGrid from "./VideosGrid";
// import PaginateVideoGrid from "./PaginateVideoGrid";
import { VideosDataContextProvider } from "@/context/videos/useVideosData";
import { VideoModalContextProvider } from "@/context/videos/useVideoModal";
import { LoggedInUserContextProvider } from "@/context/useLoggedInUser";
import VideosPagination from "./VideosPagination";
import { LoggedInAdminContextProvider } from "@/context/useLoggedInAdmin";
import { VideoSortByContextProvider } from "@/context/videos/useVideoSortBy";

const VideoContextsWrapper = () => {
  return (
    <>
    <LoggedInAdminContextProvider>
         <LoggedInUserContextProvider>
          <VideosDataContextProvider>
          <VideoModalContextProvider>
          <VideoFilterContextProvider>
            <VideoSortByContextProvider>
          <CombineFilters />
          <VideosGrid />
          {/* <PaginateVideoGrid /> */}
          <VideosPagination/>
          </VideoSortByContextProvider>
          </VideoFilterContextProvider>
          </VideoModalContextProvider>
          </VideosDataContextProvider>
          </LoggedInUserContextProvider>
          </LoggedInAdminContextProvider>
    </>
  );
};

export default memo(VideoContextsWrapper);
