/* eslint-disable @next/next/no-img-element */
"use client";

import { memo, useRef, useState, useLayoutEffect } from "react";
import { useVideoStore } from "@/store/videoStore";
import { Modal, ModalBody } from "flowbite-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import VideoModalCloseButton from "./VideoModalCloseButton";
import VideoModalPreviousBtn from "./VideoModalPreviousBtn";
import VideoModalNextBtn from "./VideoModalNextBtn";
import RelatedTag from "./RelatedTag";
import SimilarVideos from "./SimilarVideos";
import VideoModalSmallPreviousBtn from "./VideoModalSmallPreviousBtn";
import VideoModalSmallNextBtn from "./VideoModalSmallNextBtn";
import VideoPlayBtn from "./VideoPlayBtn";
import VideoPauseBtn from "./VideoPauseBtn";
import VideoModalBodyRight from "./VideoModalBodyRight";
import VideoModalBodyRightOne from "./VideoModalBodyRightOne";

const VideoModal = () => {
  const openVideoModal = useVideoStore((s) => s.openVideoModal);
  const setOpenVideoModal = useVideoStore((s) => s.setOpenVideoModal);
  const sizeVideoModal = useVideoStore((s) => s.sizeVideoModal);
  const setSizeVideoModal = useVideoStore((s) => s.setSizeVideoModal);
  const selectedVideoUrl = useVideoStore((s) => s.selectedVideoUrl);
  const isPlaying = useVideoStore((s) => s.isPlaying);
  const setIsPlaying = useVideoStore((s) => s.setIsPlaying);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [videoHover, setVideoHover] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    function handleResize() {
      const w = window.innerWidth;
      if (w <= 640) setSizeVideoModal("md");
      else if (w <= 768) setSizeVideoModal("lg");
      else if (w <= 896) setSizeVideoModal("2xl");
      else if (w <= 1024) setSizeVideoModal("3xl");
      else if (w <= 1152) setSizeVideoModal("4xl");
      else if (w <= 1280) setSizeVideoModal("5xl");
      else if (w <= 1440) setSizeVideoModal("6xl");
      else setSizeVideoModal("7xl");
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setSizeVideoModal]);

  function handleVideoPlaying() {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      const promise = videoRef.current.play();
      if (promise !== undefined) {
        promise
          .then(() => setIsPlaying(true))
          .catch(() => {
            videoRef.current?.pause();
            setIsPlaying(false);
          });
      }
    }
  }

  function handleVideoModalClose() {
    setOpenVideoModal(false);
    const sp = new URLSearchParams(searchParams);
    router.push(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  return (
    <Modal
      dismissible
      show={openVideoModal}
      size={sizeVideoModal}
      onClose={handleVideoModalClose}
      position="center"
      className="h-screen py-4 sm:py-0"
    >
      <VideoModalPreviousBtn />
      <VideoModalCloseButton />
      <ModalBody className="p-2 sm:py-2 sm:pl-2 sm:pr-0">
        <div className="m-0.5 flex flex-col font-primary">
          <div className="m-0.5 justify-start items-start flex flex-col xl:flex-row">
            <div className="relative m-0.5 flex flex-col items-center justify-center w-full xl:w-[65%]">
              <video
                ref={videoRef}
                onClick={handleVideoPlaying}
                onMouseOver={() => setVideoHover(true)}
                onMouseOut={() => setVideoHover(false)}
                onEnded={() => setIsPlaying(false)}
                muted
                className="rounded-[10px] cursor-pointer aspect-video"
                src={selectedVideoUrl ?? ""}
              />
              {videoHover && isPlaying && <VideoPauseBtn onClick={handleVideoPlaying} />}
              {videoHover && !isPlaying && <VideoPlayBtn onClick={handleVideoPlaying} />}
              {!videoHover && !isPlaying && <VideoPlayBtn onClick={handleVideoPlaying} />}
              {!videoHover && isPlaying && <VideoPauseBtn onClick={handleVideoPlaying} />}
            </div>
            <VideoModalBodyRightOne />
            <VideoModalBodyRight />
          </div>
          <RelatedTag />
          <SimilarVideos />
        </div>
      </ModalBody>
      <VideoModalNextBtn />
      <VideoModalSmallPreviousBtn />
      <VideoModalSmallNextBtn />
    </Modal>
  );
};

export default memo(VideoModal);
