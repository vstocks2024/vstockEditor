/* eslint-disable @next/next/no-img-element */
"use client";

import { memo, useLayoutEffect } from "react";
import { useVectorStore } from "@/store/vectorStore";
import { Modal, ModalBody } from "flowbite-react";
import VectorModalCloseButton from "./VectorModalCloseButton";
import VectorModalPreviousBtn from "./VectorModalPreviousBtn";
import VectorModalNextBtn from "./VectorModalNextBtn";
import RelatedTag from "./RelatedTag";
import SimilarVectors from "./SimilarVectors";
import VectorModalSmallPreviousBtn from "./VectorModalSmallPreviousBtn";
import VectorModalSmallNextBtn from "./VectorModalSmallNextBtn";
import VectorModalRightBodyTwo from "./VectorModalRightBodyTwo";
import VectorModalRightBodyOne from "./VectorModalRightBodyOne";

const VectorModal = () => {
  const openVectorModal = useVectorStore((s) => s.openVectorModal);
  const setOpenVectorModal = useVectorStore((s) => s.setOpenVectorModal);
  const sizeVectorModal = useVectorStore((s) => s.sizeVectorModal);
  const setSizeVectorModal = useVectorStore((s) => s.setSizeVectorModal);
  const selectedVectorUrl = useVectorStore((s) => s.selectedVectorUrl);

  useLayoutEffect(() => {
    function handleResize() {
      const w = window.innerWidth;
      if (w <= 640) setSizeVectorModal("md");
      else if (w <= 768) setSizeVectorModal("lg");
      else if (w <= 896) setSizeVectorModal("2xl");
      else if (w <= 1024) setSizeVectorModal("3xl");
      else if (w <= 1152) setSizeVectorModal("4xl");
      else if (w <= 1280) setSizeVectorModal("5xl");
      else if (w <= 1440) setSizeVectorModal("6xl");
      else setSizeVectorModal("7xl");
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setSizeVectorModal]);

  return (
    <Modal
      dismissible
      show={openVectorModal}
      size={sizeVectorModal}
      onClose={() => setOpenVectorModal(false)}
      position="center"
      className="h-screen py-4 sm:py-0 relative"
    >
      <VectorModalPreviousBtn />
      <VectorModalCloseButton />
      <ModalBody className="p-2 sm:py-2 sm:pl-2 sm:pr-0">
        <div className="m-0.5 flex flex-col font-primary">
          <div className="m-0.5 justify-start items-start flex flex-col xl:flex-row">
            <div className="relative m-0.5 flex flex-col items-center justify-center w-full xl:w-[65%]">
              <img
                className="h-[250px] sm:h-[350px] md:h-[375px] lg:h-[400px] xl:h-[425px] 2xl:h-[450px] rounded-md aspect-auto"
                alt=""
                src={selectedVectorUrl ?? ""}
              />
            </div>
            <VectorModalRightBodyOne />
            <VectorModalRightBodyTwo />
          </div>
          <RelatedTag />
          <SimilarVectors />
        </div>
      </ModalBody>
      <VectorModalNextBtn />
      <VectorModalSmallPreviousBtn />
      <VectorModalSmallNextBtn />
    </Modal>
  );
};

export default memo(VectorModal);
