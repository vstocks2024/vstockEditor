"use client";
import { TableCell } from "flowbite-react";
import { memo, useEffect, useRef } from "react";

type VideoTableCellPropType = {
    videoPath: string;
}

const VideoTableCell = ({props}:{props:VideoTableCellPropType}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  console.log(process.env.NEXT_PUBLIC_SUPABASE_OBJECT_PATH,props.videoPath);
  function handleVideoPlay() {
    if (!videoRef.current) return;
    videoRef.current.play();
  }
  function handleVideoPause() {
    if (!videoRef.current) return;
    videoRef.current.pause();
  }
  function handleVideoDownload(){
    if (!videoRef.current) return;
    const videoSrc = videoRef.current.src;
    const link = document.createElement("a");
    link.href = videoSrc;
    link.download = "video.mp4"; // Set the desired filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
useEffect(()=>{
  const currentVideoRef = videoRef.current;
  if(!currentVideoRef) return; 
  currentVideoRef.addEventListener("mouseenter", handleVideoPlay);
  currentVideoRef.addEventListener("mouseleave", handleVideoPause);
  currentVideoRef.addEventListener("click", handleVideoDownload);
  return ()=>{
    currentVideoRef.removeEventListener("mouseenter", handleVideoPlay);
    currentVideoRef.removeEventListener("mouseleave", handleVideoPause);
    currentVideoRef.removeEventListener("click", handleVideoDownload);
  } 
},[])

  return (
    <TableCell className="w-[300px] text-center">
      <video
      className="w-[250px] aspect-auto cursor-pointer rounded-md"
        ref={videoRef}
        controls={false}
        muted
        src={`${process.env.NEXT_PUBLIC_SUPABASE_OBJECT_PATH}/${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}/${props.videoPath}`}
        onContextMenu={(e) => {
          e.preventDefault();
          return false;
        }}
      ></video>
    </TableCell>
  );
};

export default memo(VideoTableCell);
