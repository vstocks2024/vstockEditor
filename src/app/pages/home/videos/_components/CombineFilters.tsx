"use client";

import useVideoFilter from "@/context/videos/useVideoFilter";
import React, { memo } from "react";
import { BsSliders } from "react-icons/bs";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import SortBy from "./SortBy";

const CombineFilters = () => {
  const { openVideoFilter, setOpenVideoFilter } = useVideoFilter();
  return (
    <>
      <div className=" hidden mx-[30px]  lg:mx-[120px] 2xl:mx-auto 2xl:max-w-[1440px] md:flex md:flex-row  items-center  justify-between relative py-6">
        <div className="inline-flex flex-row items-center justify-between">
          <span className="px-1 py-2 cursor-pointer">
            <BsSliders fill={"black"} size={20} />
          </span>
          <span className="font-semibold p-1 inline-flex flex-row items-center justify-between cursor-pointer">
            <h3 className=" text-black  text-[20px] font-primary font-medium not-italic text-center">
              Filters
            </h3>

            {openVideoFilter ? (
              <MdKeyboardArrowUp
                className="cursor-pointer"
                fill={"black"}
                onClick={() => {
                  setOpenVideoFilter(!openVideoFilter);
                }}
                size={24}
              />
            ) : (
              <MdKeyboardArrowDown
                className="cursor-pointer"
                fill={"black"}
                onClick={() => setOpenVideoFilter(!openVideoFilter)}
                size={24}
              />
            )}
          </span>
        </div>
        <div>
          <SortBy />
        </div>
      </div>
    </>
  );
};

export default memo(CombineFilters);
