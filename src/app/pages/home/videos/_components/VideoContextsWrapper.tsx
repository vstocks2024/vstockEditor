import React, { memo } from "react";
import CombineFilters from "./CombineFilters";
import VideosGrid from "./VideosGrid";
import VideosPagination from "./VideosPagination";

const VideoContextsWrapper = () => (
  <>
    <CombineFilters />
    <VideosGrid />
    <VideosPagination />
  </>
);

export default memo(VideoContextsWrapper);
