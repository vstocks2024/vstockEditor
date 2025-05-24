"use client";
import  useVideoModal from "@/context/videos/useVideoModal";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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
    <IoClose size={24} className="flex md:hidden absolute bg-none p-2 rounded-full  border-none -top-0.5 -right-1 cursor-pointer h-auto w-auto" onClick={handleModalClose}  color="black" />
    <IoClose size={30} className="hidden md:flex   absolute bg-none p-2 rounded-full hover:bg-white/15 top-0 -right-12 cursor-pointer h-auto w-auto" onClick={handleModalClose}  color="white" />
    </>
  );
}

export default memo(VideoModalCloseButton);