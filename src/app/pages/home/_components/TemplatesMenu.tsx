import React, { memo } from "react";
import VectorsMenu from "./VectorsMenu";
import VideosMenu from "./VideosMenu";

const TemplatesMenu = () => {
  return (
    <div className="flex flex-col items-stretch justify-start py-4 pl-5 pr-3 min-h-[260px] w-[140px] border-r-0">
      <VectorsMenu />
      <VideosMenu />
    </div>
  );
};

export default memo(TemplatesMenu);