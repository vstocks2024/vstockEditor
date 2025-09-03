"use client";
import React, { memo } from "react";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import {  PiShareFatFill } from "react-icons/pi";
import VideoShareDialogBox from "./VideoShareDialogBox";
import RightOneShareLinkAlert from "./RightOneShareLinkAlert";

const RightOneShareLink = () => {
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  
  return (
    <>
      {(loggedInUser && !loggedInAdmin) || (!loggedInUser && loggedInAdmin) ? (
        <VideoShareDialogBox>
          <PiShareFatFill fill="black" className="cursor-pointer" size={18}/>
        </VideoShareDialogBox>
      ) : (
        <RightOneShareLinkAlert />
      )}
    </>
  );
};

export default memo(RightOneShareLink);
