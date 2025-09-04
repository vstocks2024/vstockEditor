import useVideoModal from '@/context/videos/useVideoModal';
import React, { memo } from 'react'
import RightOneLikeShareDownload from './RightOneLikeShareDownload';

const VideoModalBodyRightOne=()=>{
    const {selectedVideo}=useVideoModal();
  return (
    <div className="flex flex-col items-start justify-start xl:hidden w-full mx-0.5 my-1">
      <RightOneLikeShareDownload/>
      <div className=" mx-0.5 my-1 flex flex-row items-center justify-start ">
                  <h3 className="text-[14px] font-bold text-black font-primary">Name</h3>
                  &nbsp;&nbsp;
                  <span className="text-[14px] font-normal text-wrap text-black font-primary">
                    {selectedVideo.name}
                  </span>
      </div>
            <div className=" mx-0.5 my-1 ">
                  <h3 className="text-sm font-primary font-bold text-black">Description</h3>
                  <p className="text-xs text-justify font-normal  font-primary text-wrap text-black">
                    {selectedVideo.description}
                  </p>
                </div>
    </div>
  )
}

export default memo(VideoModalBodyRightOne);