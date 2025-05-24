"use client";
import React, { memo } from 'react';
import VideoLikeButton from './VideoLikeButton';
import VideoShareButton from './VideoShareButton';
const VideoLikeShareWrapper=()=>{
    return (
    <div className="hidden lg:w-full lg:flex  lg:flex-row w-auto items-center h-auto justify-center space-x-4 px-6 m-0.5 py-1">
       <VideoLikeButton/>
       <VideoShareButton/>
  </div>
  )
}

export default memo(VideoLikeShareWrapper);