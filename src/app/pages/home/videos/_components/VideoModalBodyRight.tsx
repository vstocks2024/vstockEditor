import React, { memo } from 'react'
import VideoMp4DownloadLink from './VideoMp4DownloadLink'
import useVideoModal from '@/context/videos/useVideoModal';
// import { useRouter } from 'next/navigation';
import VideoLikeShareWrapper from "./VideoLikeShareWrapper";
import { Bounce, ToastContainer } from "react-toastify";


const VideoModalBodyRight=()=> {
      const { selectedVideo } = useVideoModal();
      // const router=useRouter();
  return (
         <div className="relative hidden xl:flex xl:flex-col xl:items-start xl:justify-between m-0.5  xl:w-[35%] xl:h-[425px] 2xl:h-[450px]">
                <div className=" m-0.5 p-1 flex flex-row items-center justify-start ">
                  <h3 className="text-lg font-bold text-black font-primary">Name</h3>
                  &nbsp;&nbsp;
                  <span className="text-sm font-normal text-wrap text-black font-primary">
                    {selectedVideo.name}
                  </span>
                </div>
                <div className=" m-0.5 p-1 ">
                  <h3 className="text-lg  font-primary font-bold text-black">Description</h3>
                  <p className="text-sm text-justify font-normal  font-primary text-wrap text-black w-full h-[100px] overflow-y-auto">
                    {selectedVideo.description}
                  </p>
                </div>
                <div className="m-0.5 w-full p-1 h-auto hidden lg:flex lg:flex-col items-center space-y-1">
                  <p className="text-base font-semibold text-black font-primary  m-0.5 p-1">
                    Download or edit in your computer as
                  </p>

                  <div className="flex flex-row w-full items-center justify-around  m-0.5 p-1">
                 <VideoMp4DownloadLink/>
                  </div>
                </div>
                <div className=" hidden lg:flex lg:flex-col bg-[#F3F3F3] h-auto w-full  items-center space-y-1 px-3 py-1">
                  <p className="text-lg font-normal m-0.5">OR</p>
                  <div className="flex flex-row items-center w-full justify-around m-0.5 p-1">
                    <button
                      // onClick={() => router.push("/")}
                      disabled={true}
                      className="rounded-full font-primary opacity-25 text-center cursor-not-allowed text-nowrap p-2 text-base w-1/2 text-white m-0.5 bg-[#0B85AC]"
                    >
                      Edit Online
                    </button>
                    <button
                      // onClick={() => router.push("/")}
                      disabled={true}
                      className="rounded-full text-center font-primary opacity-25 cursor-not-allowed  p-2 text-base w-1/2 text-white text-nowrap m-0.5 bg-[#0B85AC]"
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
  )
}

export default  memo(VideoModalBodyRight);