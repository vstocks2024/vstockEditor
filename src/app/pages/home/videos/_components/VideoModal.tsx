/* eslint-disable @next/next/no-img-element */
"use client";

import useVideoModal from "@/context/videos/useVideoModal";
import { Modal, ModalBody } from "flowbite-react";
import { memo } from "react";
import VideoModalCloseButton from "./VideoModalCloseButton";
import VideoModalPreviousBtn from "./VideoModalPreviousBtn";
import VideoModalNextBtn from "./VideoModalNextBtn";
import RelatedTag from "./RelatedTag";
import SimilarVideos from "./SimilarVideos";
import { PiShareFatFill } from "react-icons/pi";
import Link from "next/link";
import VideoLikeShareWrapper from "./VideoLikeShareWrapper";
import { FaHeart } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { Bounce, ToastContainer } from "react-toastify";
import VideoModalSmallPreviousBtn from "./VideoModalSmallPreviousBtn";
import VideoModalSmallNextBtn from "./VideoModalSmallNextBtn";
import VideoDownloadLink from "./VideoDownloadLink";


const VideoModal = () => {
  const {
    selectedVideo,
    openVideoModal,
    setOpenVideoModal,
    sizeVideoModal,
    selectedVideoUrl,
  } = useVideoModal();
  const router = useRouter();
  return (
    <>
      <Modal
        dismissible
        show={openVideoModal}
        size={sizeVideoModal}
        onClose={() => setOpenVideoModal(false)}
        position={"center"}
        className="h-screen"
      >
        <VideoModalPreviousBtn />
        <VideoModalCloseButton />
        <ModalBody>
          <div className="m-0.5  flex flex-col font-primary">
            <div className=" m-0.5  justify-start items-start flex flex-col  lg:flex-row">
              <div className="relative  m-0.5   flex flex-col items-center justify-center  w-full  lg:w-[60%] xl:w-[65%]">
                <Link className="cursor-pointer" href={"/"}>
                
                <video
                  muted
                  autoPlay
                  loop
                  className={`h-[250px] sm:h-[350px] md:h-[375px] lg:h-[400px] xl:h-[425px] 2xl:h-[450px] rounded-md cursor-pointer aspect-auto`}
                   src={selectedVideoUrl}
                  />
                </Link>
                <div className="absolute inline-block -translate-x-[10%] -translate-y-[15%] top-[2%] right-[1%] items-center justify-center space-y-1 lg:hidden">
                  <FaHeart fill="black" className="cursor-pointer" size={30} />
                  <PiShareFatFill fill="black" className="cursor-pointer" size={30}/>
                </div>
              </div>
              <div className="relative hidden lg:flex lg:flex-col lg:items-start lg:justify-between m-0.5 lg:h-auto lg:w-[40%] xl:w-[35%] xl:h-[425px] 2xl:h-[450px]">
                <div className=" m-0.5 p-1 flex flex-row items-center justify-start ">
                  <h3 className="text-lg font-bold text-black font-primary">Name</h3>
                  &nbsp;&nbsp;
                  <span className="text-sm font-normal text-wrap text-black font-primary">
                    {selectedVideo.name}
                  </span>
                </div>
                <div className=" m-0.5 p-1 ">
                  <h3 className="text-lg font-primary font-bold text-black">Description</h3>
                  <p className="text-sm font-normal  font-primary text-wrap text-black">
                    {selectedVideo.description}
                  </p>
                </div>
                <div className="m-0.5 w-full p-1 h-auto hidden lg:flex lg:flex-col items-center space-y-1">
                  <p className="text-base font-semibold text-black font-primary  m-0.5 p-1">
                    Download or edit in your computer as
                  </p>

                  <div className="flex flex-row w-full items-center justify-around  m-0.5 p-1">
                 <VideoDownloadLink/>
                  </div>
                </div>
                <div className=" hidden lg:flex lg:flex-col bg-[#F3F3F3] h-auto w-full  items-center space-y-1 px-3 py-1">
                  <p className="text-lg font-normal m-0.5">OR</p>
                  <div className="flex flex-row items-center w-full justify-around m-0.5 p-1">
                    <button
                      onClick={() => router.push("/")}
                      className="rounded-full font-primary text-center cursor-pointer text-nowrap p-2 text-base w-1/2 text-white m-0.5 bg-[#0B85AC]"
                    >
                      Edit Online
                    </button>
                    <button
                      onClick={() => router.push("/")}
                      className="rounded-full text-center font-primary  cursor-pointer p-2 text-base w-1/2 text-white text-nowrap m-0.5 bg-[#0B85AC]"
                    >
                      Edit Animation
                    </button>
                  </div>
                </div>
                <VideoLikeShareWrapper />
                <ToastContainer
                  position="top-right"
                  autoClose={4000}
                  hideProgressBar={false}
                  newestOnTop={false}
                  closeOnClick={false}
                  rtl={false}
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover={false}
                  theme="light"
                  transition={Bounce}
                />
              </div>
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
