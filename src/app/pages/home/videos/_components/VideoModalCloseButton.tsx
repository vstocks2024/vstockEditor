"use client";
import  useVideoModal from "@/context/videos/useVideoModal";
import { usePathname, useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import React, { memo } from "react";
import { IoClose } from "react-icons/io5";

const  VideoModalCloseButton=()=>{
  const {setOpenVideoModal}=useVideoModal();
  const router=useRouter();
  const pathname=usePathname();
  const searchParams=useSearchParams();
  const sp=new URLSearchParams(searchParams);
  const handleModalClose=()=>{
    setOpenVideoModal(false);
    sp.delete("uuid");
    router.push(`${pathname}?${sp.toString()}`,{scroll:false});
  }
  return (
    <>
    <IoClose size={30} className="flex sm:hidden z-10 absolute bg-none p-2 rounded-full hover:bg-white/30   border-none -top-10 -right-4 cursor-pointer h-auto w-auto" onClick={handleModalClose}  color="white" />
    <IoClose size={30} className="hidden sm:flex  z-10 absolute border-none bg-none p-2 rounded-full hover:bg-white/30 top-0 -right-12 cursor-pointer h-auto w-auto" onClick={handleModalClose}  color="white" />
    </>
  );
}

export default memo(VideoModalCloseButton);