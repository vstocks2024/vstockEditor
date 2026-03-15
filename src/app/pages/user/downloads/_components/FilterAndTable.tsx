"use client";
import React, { memo } from "react";
import { useSearchParams } from "next/navigation";
import Filter from "./Filter";
import DownloadedTable from "./DownloadedTable";
import DownloadedVideosTable from "./DownloadedVideosTable";
import VectorsPagination from "./VectorsPagination";
import VideosPagination from "./VideosPagination";
import useDownloadDataFetcher from "@/hooks/useDownloadDataFetcher";

const FilterAndTable = () => {
  useDownloadDataFetcher();
  const searchParams = useSearchParams();
  const type = searchParams.get("type");

  return (
    <div>
      <div className="block xl:flex xl:flex-row mx-[10px] sm:mx-[50px] md:mx-[80px] lg:mx-[120px] my-6 xl:items-start xl:justify-start">
        <Filter />
        {type === "vectors" ? (
          <DownloadedTable />
        ) : type === "videos" ? (
          <DownloadedVideosTable />
        ) : null}
      </div>
      {type === "vectors" ? (
        <VectorsPagination />
      ) : type === "videos" ? (
        <VideosPagination />
      ) : null}
    </div>
  );
};

export default memo(FilterAndTable);
