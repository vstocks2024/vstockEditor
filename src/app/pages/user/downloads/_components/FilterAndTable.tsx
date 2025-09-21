"use client";
import React, { memo } from "react";
import Filter from "./Filter";
import DownloadedTable from "./DownloadedTable";
import VectorsPagination from "./VectorsPagination";
import { useSearchParams } from "next/navigation";
import DownloadedVideosTable from "./DownloadedVideosTable";
import VideosPagination from "./VideosPagination";

const FilterAndTable = () => {
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams);
  return (
    <div>
      <div className="block xl:flex xl:flex-row mx-[10px] sm:mx-[50px] md:mx-[80px] lg:mx-[120px] my-6  xl:items-start xl:justify-start">
        <Filter />
        {sp.get("type") === "vectors" ? (
          <DownloadedTable />
        ) : sp.get("type") === "videos" ? (
          <DownloadedVideosTable />
        ) : (
          <></>
        )}
      </div>
 {sp.get("type")==="vectors" ?   <VectorsPagination />: sp.get("type") === "videos" ? (
          <VideosPagination/>
        ) : (
          <></>
        )}
    </div>
  );
};

export default memo(FilterAndTable);
