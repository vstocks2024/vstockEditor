/* eslint-disable @next/next/no-img-element */
"use client";

import useVectorModal from "@/context/useVectorModal";
import { Modal, ModalBody } from "flowbite-react";
import { memo } from "react";
import VectorModalCloseButton from "./VectorModalCloseButton";
import VectorModalPreviousBtn from "./VectorModalPreviousBtn";
import VectorModalNextBtn from "./VectorModalNextBtn";
import RelatedTag from "./RelatedTag";
import SimilarVectors from "./SimilarVectors";
import { PiShareFatFill } from "react-icons/pi";
import { FaHeart } from "react-icons/fa";
import VectorModalSmallPreviousBtn from "./VectorModalSmallPreviousBtn";
import VectorModalSmallNextBtn from "./VectorModalSmallNextBtn";
import VectorModalRightBodyTwo from "./VectorModalRightBodyTwo";
import VectorModalRightBodyOne from "./VectorModalRightBodyOne";


const VectorModal = () => {
  const {
    openVectorModal,
    setOpenVectorModal,
    sizeVectorModal,
    selectedVectorUrl,
  } = useVectorModal();
  
  return (
    <>
      <Modal
        dismissible
        show={openVectorModal}
        size={sizeVectorModal}
        onClose={() => setOpenVectorModal(false)}
        position={"center"}
        className="h-screen py-4 sm:py-0"
      >
        <VectorModalPreviousBtn />
        <VectorModalCloseButton />
        <ModalBody className="p-2 sm:py-2 sm:pl-2 sm:pr-0">
          <div className="m-0.5  flex flex-col font-primary">
            <div className=" m-0.5  justify-start items-start flex flex-col  lg:flex-row">
              <div className="relative  m-0.5   flex flex-col items-center justify-center  w-full  lg:w-[60%] xl:w-[65%]">
                <img
                    className={`h-[250px] sm:h-[350px] md:h-[375px] lg:h-[400px] xl:h-[425px] 2xl:h-[450px] rounded-md  aspect-auto`}
                    alt=""
                    src={selectedVectorUrl}
                  />
              </div>
              <VectorModalRightBodyOne/>
         <VectorModalRightBodyTwo/>
            </div>
            <RelatedTag />
            <SimilarVectors />
          </div>
        </ModalBody>
        <VectorModalNextBtn />
        <VectorModalSmallPreviousBtn/>
        <VectorModalSmallNextBtn/>
      </Modal>
    </>
  );
};

export default memo(VectorModal);
