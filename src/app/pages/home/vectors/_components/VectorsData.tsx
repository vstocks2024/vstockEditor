"use client";
import { memo } from "react";
import useVectorsData from "../../../../../context/useVectorsData";
import VectorCard from "./VectorCard";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import useVectorFilter from "@/context/useVectorFilter";
import LoadingVector from "./LoadingVector";

const VectorsData = () => {
  const { vectors, loading } = useVectorsData();
  console.log("vectors", vectors);
  const { openVectorFilter } = useVectorFilter();

  const breakpoints = openVectorFilter
    ? {
        320: 1,
        896: 2,
        1536: 3,
        1920: 4,
      }
    : {
        320: 1,
        500: 2,
        1024: 3,
        1664: 4,
        1920: 5,
      };

  const columnsCount = openVectorFilter ? 4 : 5;

  return (
    <ResponsiveMasonry columnsCountBreakPoints={breakpoints}>
      <Masonry columnsCount={columnsCount}>
        {loading
          ? Array.from({ length: 12 }).map((_, idx) => (
              <LoadingVector key={`vector-skeleton-${idx}`} />
            ))
          : // eslint-disable-next-line @typescript-eslint/no-explicit-any
            vectors.map((item: any) => (
              <VectorCard key={item.vector_id} card={item} />
            ))}
      </Masonry>
    </ResponsiveMasonry>
  );
};

export default memo(VectorsData);
