"use client";
import { memo } from "react";
import useVectorDataFetcher from "@/hooks/useVectorDataFetcher";
import { useVectorStore } from "@/store/vectorStore";
import VectorCard from "./VectorCard";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import LoadingVector from "./LoadingVector";

const VectorsData = () => {
  useVectorDataFetcher();
  const vectors = useVectorStore((s) => s.vectors);
  const loading = useVectorStore((s) => s.loading);
  const error = useVectorStore((s) => s.error);
  const openVectorFilter = useVectorStore((s) => s.openVectorFilter);

  const breakpoints = openVectorFilter
    ? { 320: 1, 896: 2, 1536: 3, 1920: 4 }
    : { 320: 1, 500: 2, 1024: 3, 1664: 4, 1920: 5 };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <p className="text-red-500 font-medium">Failed to load vectors.</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <ResponsiveMasonry columnsCountBreakPoints={breakpoints}>
      <Masonry>
        {loading
          ? Array.from({ length: 12 }).map((_, i) => (
              <LoadingVector key={`skeleton-${i}`} />
            ))
          : vectors.map((item) => (
              <VectorCard key={item.vector_id} card={item} />
            ))}
      </Masonry>
    </ResponsiveMasonry>
  );
};

export default memo(VectorsData);
