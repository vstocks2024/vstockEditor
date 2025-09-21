import useVectorModal from '@/context/useVectorModal';
// import { useRouter } from 'next/navigation';
import React  from 'react';
import VectorLikeShareWrapper from "./VectorLikeShareWrapper";
import VectorSVGDownloadLink from "./VectorSVGDownloadLink";
import VectorJPEGDownloadLink from "./VectorJPEGDownloadLink";
import VectorAIDownloadLink from "./VectorAIDownloadLink";
import { Bounce, ToastContainer } from "react-toastify";

const VectorModalRightBodyTwo=()=>{
     const { selectedVector } = useVectorModal();
    // const router = useRouter();
  return (
          <div className="relative hidden xl:flex xl:flex-col xl:items-start xl:justify-between m-0.5 xl:h-auto xl:w-[35%] 2xl:h-[450px]">
                <div className=" m-0.5 p-1 flex flex-row items-center justify-start ">
                  <h3 className="text-lg font-bold text-black font-primary">Name</h3>
                  &nbsp;&nbsp;
                  <span className="text-sm font-normal text-wrap text-black font-primary">
                    {selectedVector.name}
                  </span>
                </div>
                <div className=" m-0.5 p-1 ">
                  <h3 className="text-lg font-primary font-bold text-black">Description</h3>
                  <p className="text-sm px-1 font-normal overflow-y-auto  text-justify h-[100px] font-primary text-wrap text-black">
                    {selectedVector.description}
                  </p>
                </div>
                <div className="m-0.5 w-full p-1 h-auto hidden lg:flex lg:flex-col items-center space-y-1">
                  <p className="text-base font-semibold text-black font-primary  m-0.5 p-1">
                    Download or edit in your computer as
                  </p>

                  <div className="flex flex-row w-full items-center justify-around  m-0.5 p-1">
                    <VectorSVGDownloadLink />
                    <VectorJPEGDownloadLink />
                    <VectorAIDownloadLink />
                  </div>
                </div>
                <div className=" hidden lg:flex lg:flex-col bg-[#F3F3F3] h-auto w-full  items-center space-y-1 px-3 py-1">
                  <p className="text-lg font-normal m-0.5">OR</p>
                  <div className="flex flex-row items-center w-full justify-around m-0.5 p-1">
                    <button
                    disabled={true}
                      // onClick={() => router.push("/")}
                      className="rounded-full font-primary text-center  opacity-25 cursor-not-allowed text-nowrap p-2 text-base w-1/2 text-white m-0.5 bg-[#0B85AC]"
                    >
                      Edit Online
                    </button>
                    <button
                    disabled={true}
                      // onClick={() => router.push("/")}
                      className="rounded-full text-center font-primary opacity-25 cursor-not-allowed p-2 text-base w-1/2 text-white text-nowrap m-0.5 bg-[#0B85AC]"
                    >
                      Edit Animation
                    </button>
                  </div>
                </div>
                <VectorLikeShareWrapper />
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

export default VectorModalRightBodyTwo;