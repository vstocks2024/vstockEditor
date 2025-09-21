"use client";

import React, { memo } from "react";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import VectorModalRightBodyOneDownloadBtnLoginAlert from "./VectorModalRightBodyOneDownloadBtnLoginAlert";
import VectorModalRightBodyOneJPEGSVGAIDownload from "./VectorModalRightBodyOneJPEGSVGAIDownload";

const VectorModalRightBodyOneDownloadBtn = () => {
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();

  return (
    <>
      {(loggedInUser && !loggedInAdmin) || (!loggedInUser && loggedInAdmin) ? (
        <VectorModalRightBodyOneJPEGSVGAIDownload />
      ) : (
        <VectorModalRightBodyOneDownloadBtnLoginAlert />
      )}
    </>
  );
};

export default memo(VectorModalRightBodyOneDownloadBtn);
