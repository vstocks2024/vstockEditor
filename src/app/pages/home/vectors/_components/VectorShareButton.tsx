"use client";
import React, { memo } from "react";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import { PiShare } from "react-icons/pi";
import VectorShareButtonLoginAlert from "./VectorShareButtonLoginAlert";
import VectorShareDialogBox from "./VectorShareDialogBox";

const VectorShareButton = () => {
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  
  return (
    <>
      {(loggedInUser && !loggedInAdmin) || (!loggedInUser && loggedInAdmin) ? (
        <VectorShareDialogBox>
          <button
            className="cursor-pointer p-2 flex-grow space-x-2 rounded-md  flex flex-row items-center justify-center bg-[#F3F3F3] flex-nowrap"
          >
            <h4 className="xl:text-lg lg:text-base text-black font-medium text-nowrap font-primary">
              Share Vector
            </h4>
            <PiShare fill={"black"} size={20} />
          </button>
        </VectorShareDialogBox>
      ) : (
        <VectorShareButtonLoginAlert />
      )}
    </>
  );
};

export default memo(VectorShareButton);
