"use client";
import useVectorModal from "@/context/useVectorModal";
import useVectorsData from "@/context/useVectorsData";
import React, { memo } from "react";
import { FaChevronLeft } from "react-icons/fa";

const VectorModalPreviousBtn = () => {
  const { vectors } = useVectorsData();
  const { selectedVector, setSelectedVector } = useVectorModal();

  const index = selectedVector ? vectors.findIndex((v) => v.vector_id === selectedVector.vector_id) : -1;

  function handleModalPrevClick() {
    if (index > 0) {
      const prev = vectors[index - 1];
      if (prev) setSelectedVector(prev);
    }
  }

  return (
    <button
      onClick={handleModalPrevClick}
      className={`${index === 0 ? "hidden" : "flex"} absolute hidden md:flex p-2 cursor-pointer rounded-full bg-none hover:bg-white/15 top-1/2 -translate-y-1/2 -left-16`}
    >
      <FaChevronLeft
        className={`${index === 0 ? "hidden" : "flex"}`}
        size={30}
        fill="#EEE"
      />
    </button>
  );
};

export default memo(VectorModalPreviousBtn);
