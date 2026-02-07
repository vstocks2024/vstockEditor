"use client";
import CardLoading from "@/app/pages/home/_components/CardLoading";
import { createClient } from "@/utils/supabase/client";
import { TableCell } from "flowbite-react";
import { memo, Suspense, useEffect, useRef } from "react";



const VideoTableCell = ({videoPath}:{videoPath:string}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  // console.log(process.env.NEXT_PUBLIC_SUPABASE_OBJECT_PATH,videoPath);
  function handleVideoPlay() {
    if (!videoRef.current) return;
    videoRef.current.play();
  }
  function handleVideoPause() {
    if (!videoRef.current) return;
    videoRef.current.pause();
  }
  async function handleVideoDownload(){
    if (!videoRef.current) return;
    const supabase=createClient();
    try{
       const { data, error } = await supabase.storage
        .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!}`)
        .download(videoPath);
    if (error) throw new Error(error.message);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(data);
    link.download = "video.mp4"; // Set the desired filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    }
    catch (error) {
      console.error("Error downloading file:", error);
    } finally {
    }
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
    <TableCell className="w-[300px] text-center bg-[#FAf9FB]">
      <Suspense fallback={<CardLoading/>}>
      <video
      className="w-[250px] aspect-auto cursor-pointer rounded-md"
        ref={videoRef}
        controls={false}
        muted
        src={`${process.env.NEXT_PUBLIC_SUPABASE_OBJECT_PATH}/${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}/${videoPath}`}
        onContextMenu={(e) => {
          e.preventDefault();
          return false;
        }}
      ></video>
      </Suspense>
    </TableCell>
  );
};

export default memo(VideoTableCell);
