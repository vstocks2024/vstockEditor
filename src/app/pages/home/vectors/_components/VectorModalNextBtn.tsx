"use client";
import useVectorsData from "@/context/useVectorsData";
import useVectorModal from "@/context/useVectorModal";
import React, { memo } from "react";
import { FaChevronRight } from "react-icons/fa";

const VectorModalNextBtn = () => {
  const { vectors } = useVectorsData();
  const { selectedVector, setSelectedVector } = useVectorModal();

  const index = selectedVector ? vectors.findIndex((v) => v.vector_id === selectedVector.vector_id) : -1;
  const lastIndex = vectors.length - 1;

  function handleModalNextClick() {
    if (index >= 0 && index < lastIndex) {
      const next = vectors[index + 1];
      if (next) setSelectedVector(next);
    }
  }

  return (
    <button
      onClick={handleModalNextClick}
      className={`${
        index === lastIndex ? "hidden" : "md:flex"
      } absolute p-2 hidden md:flex cursor-pointer rounded-full bg-none hover:bg-white/15 top-1/2 -translate-y-1/2 -right-16`}
    >
      <FaChevronRight
        className={`${index === lastIndex ? "hidden" : "flex"}`}
        size={30}
        fill="#EEE"
      />
    </button>
  );
};

export default memo(VectorModalNextBtn);
