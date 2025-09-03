"use client";
import React, { memo } from "react";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import { PiShare } from "react-icons/pi";
import VectorShareDialogBox from "./VectorShareDialogBox";
import VectorModalRightBodyOneSharesBtnLoginAlert from "./VectorModalRightBodyOneSharesBtnLoginAlert";

const VectorModalRightBodyOneShareBtn = () => {
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  
  return (
    <>
      {(loggedInUser && !loggedInAdmin) || (!loggedInUser && loggedInAdmin) ? (
        <VectorShareDialogBox>
          <PiShare fill={"black"} size={20} />
          </VectorShareDialogBox>
      ) : (
        <VectorModalRightBodyOneSharesBtnLoginAlert />
      )}
    </>
  );
};

export default memo(VectorModalRightBodyOneShareBtn);
