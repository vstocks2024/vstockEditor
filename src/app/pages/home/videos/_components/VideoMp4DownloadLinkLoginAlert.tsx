"use client";

import { useRouter } from "next/navigation";
import React, { memo } from "react";
import { FaArrowDownLong } from "react-icons/fa6";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const VideoMp4DownloadLinkLoginAlert = () => {
  const router=useRouter();
  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger asChild>
        <button
        className={`bg-[#0BAC6F]  cursor-pointer  w-full
        flex flex-row font-primary items-center flex-nowrap text-nowrap justify-center  p-1 rounded-full text-lg font-normal text-white`}
      >
        MP4&nbsp;
        <FaArrowDownLong size={13} color="#FFFFFF" />
      </button>
        </AlertDialogTrigger>
        <AlertDialogContent className="bg-white">
      <AlertDialogHeader>
        <AlertDialogTitle className="font-primary">Login</AlertDialogTitle>
        <AlertDialogDescription className="font-primary">
          You are not logged in ,Login in first
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel className="text-[#2E67DD] cursor-pointer font-primary">
          Cancel
        </AlertDialogCancel>
        <AlertDialogAction
          onClick={() =>
            router.push("/pages/login", { scroll: true })
          }
          className="bg-[#2E67DD] text-white cursor-pointer font-primary"
        >
          Log In
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
    </>
  );
};

export default memo(VideoMp4DownloadLinkLoginAlert);

