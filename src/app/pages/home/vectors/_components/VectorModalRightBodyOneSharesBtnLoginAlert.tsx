"use client";

import { useRouter } from "next/navigation";
import React, { memo } from "react";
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
} from "@/components/ui/alert-dialog";
import { PiShareFatFill } from "react-icons/pi";



const VectorModalRightBodyOneSharesBtnLoginAlert = () => {
  const router = useRouter();
  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger asChild>
       <PiShareFatFill type="button" fill="black" className="cursor-pointer" size={18}/>
        </AlertDialogTrigger>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-primary">Login</AlertDialogTitle>
            <AlertDialogDescription className="font-primary">
              You are not logged in ,Login in first
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-[#2E67DD] font-primary cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => router.push("/pages/login", { scroll: true })}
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

export default memo(VectorModalRightBodyOneSharesBtnLoginAlert);


