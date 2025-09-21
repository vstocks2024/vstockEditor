"use client";
import React, { memo } from "react";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import { PiShareFatFill } from "react-icons/pi";
import VectorShareDialogBox from "./VectorShareDialogBox";
import VectorModalRightBodyOneSharesBtnLoginAlert from "./VectorModalRightBodyOneSharesBtnLoginAlert";

const VectorModalRightBodyOneShareBtn = () => {
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  
  return (
    <>
      {(loggedInUser && !loggedInAdmin) || (!loggedInUser && loggedInAdmin) ? (
        <VectorShareDialogBox>
          <PiShareFatFill fill="black" className="cursor-pointer" size={18}/>
          </VectorShareDialogBox>
      ) : (
        <VectorModalRightBodyOneSharesBtnLoginAlert />
      )}
    </>
  );
};

export default memo(VectorModalRightBodyOneShareBtn);
