/* eslint-disable @next/next/no-img-element */
"use client";
import useVideoModal from "@/context/videos/useVideoModal";
import { Modal, ModalBody } from "flowbite-react";
import {   useRef, useEffect, useState, memo } from "react";
import VideoModalCloseButton from "./VideoModalCloseButton";
import VideoModalPreviousBtn from "./VideoModalPreviousBtn";
import VideoModalNextBtn from "./VideoModalNextBtn";
import RelatedTag from "./RelatedTag";
import SimilarVideos from "./SimilarVideos";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import VideoModalSmallPreviousBtn from "./VideoModalSmallPreviousBtn";
import VideoModalSmallNextBtn from "./VideoModalSmallNextBtn";
import VideoPlayBtn from "./VideoPlayBtn";
import VideoPauseBtn from "./VideoPauseBtn";
import VideoModalBodyRight from "./VideoModalBodyRight";
import VideoModalBodyRightOne from "./VideoModalBodyRightOne";


const VideoModal = () => {
  const {
    openVideoModal,
    setOpenVideoModal,
    sizeVideoModal,
    selectedVideoUrl,
    isPlaying,
    setIsPlaying,
  } = useVideoModal();
    const router=useRouter();
    const pathname=usePathname();
    const searchParams=useSearchParams();
    const sp=new URLSearchParams(searchParams);
    const [videoHover,setVideoHover]=useState(false);
  
    const videoRef =useRef<HTMLVideoElement>(null);
    const playIconRef=useRef<HTMLButtonElement>(null);
    const pauseIconRef=useRef<HTMLButtonElement>(null);
 
   
    function handleMouseEnter(){
      
        setVideoHover(true);
     }

    function handleMouseLeave(){
    setVideoHover(false);
    }
function handleOnEnded(){
  setIsPlaying(false);
}
    function handleVideoPlaying(){
    if(videoRef.current){
      if(isPlaying===true){
        videoRef.current?.pause();
        setIsPlaying(false);
      
      }else if(isPlaying===false){
      const playPromise = videoRef.current?.play();
      if(playPromise !== undefined){
        playPromise
        .then(() => {
        videoRef.current?.play();
        setIsPlaying(true);
        })
        .catch((error) => {
          console.log("Auto-play was prevented",error);
          videoRef.current?.pause();
          setIsPlaying(false);
        })
      }
    }
  }
}

function handleVideoModalClose(){
setOpenVideoModal(false);
router.push(`${pathname}?${sp.toString()}`,{scroll:false});
}

    useEffect(() => {
  const currentPlayIconRef= playIconRef.current;
  const currentPauseIconRef= pauseIconRef.current;
  const currentRef= videoRef.current;
    
    if (currentPlayIconRef && currentPauseIconRef  && currentRef) {
      // currentRef.addEventListener("click", handleVideoPlaying);
      // currentPlayIconRef.addEventListener("click", handleVideoPlaying);
      // currentPauseIconRef.addEventListener("click", handleVideoPlaying);

    }
    return () => {
      if (currentPlayIconRef && currentPauseIconRef && currentRef ) {
        // currentRef.removeEventListener("click", handleVideoPlaying);
        // currentPlayIconRef.removeEventListener("click", handleVideoPlaying);
        // currentPauseIconRef.removeEventListener("click", handleVideoPlaying);
   
      }
    };
  }, []);

  
    // useEffect(()=>{
    //      const currentRef= videoRef.current;
    //      if(!currentRef) return;
    //      else {
    //       currentRef.addEventListener("mouseenter",handleMouseEnter);
    //       return ()=>{
    //         currentRef.removeEventListener("mouseenter",handleMouseEnter);
    //       }
    //      }
    // },[])

    // useEffect(()=>{
    //    const currentRef= videoRef.current;
    //      if(!currentRef) return;
    //      else {
    //       currentRef.addEventListener("mouseleave",handleMouseLeave);
    //       return ()=>{
    //         currentRef.removeEventListener("mouseleave",handleMouseLeave);
    //       }
    //      }
    // },[])
  return (
    <>
      <Modal
        dismissible
        show={openVideoModal}
        size={sizeVideoModal}
        onClose={handleVideoModalClose }
        position={"center"}
        className="h-screen py-4 sm:py-0"
      >
        <VideoModalPreviousBtn />
        <VideoModalCloseButton />
        <ModalBody className="p-2 sm:py-2 sm:pl-2 sm:pr-0">
          <div className="m-0.5  flex flex-col font-primary">
            <div className=" m-0.5  justify-start items-start flex flex-col  xl:flex-row">
              <div className="relative  m-0.5 flex flex-col items-center justify-center  w-full xl:w-[65%]">
                <video
                ref={videoRef}
                onClick={handleVideoPlaying}
                controls={videoHover}
                onMouseOver={handleMouseEnter}
                onMouseOut={handleMouseLeave}
                onEnded={handleOnEnded}
                  muted
                  className={`rounded-[10px] cursor-pointer  aspect-video`}
                   src={selectedVideoUrl}
                  />
                  { (videoHover &&  isPlaying) ? <VideoPauseBtn onClick={handleVideoPlaying}  />  : <></> }
                  {(videoHover &&  !isPlaying) ? <VideoPlayBtn onClick={handleVideoPlaying} />: <></>}
                  {(!videoHover &&  !isPlaying) ? <VideoPlayBtn onClick={handleVideoPlaying} />: <></>}
                {(!videoHover &&  isPlaying) ? <VideoPauseBtn onClick={handleVideoPlaying}  />:<></>}
              </div>
              <VideoModalBodyRightOne />
             <VideoModalBodyRight />
            </div>
            <RelatedTag />
            <SimilarVideos />
          </div>
        </ModalBody>
        <VideoModalNextBtn />
        <VideoModalSmallPreviousBtn/>
        <VideoModalSmallNextBtn/>
      </Modal>
    </>
  );
};

export default memo(VideoModal);
