"use client";
import React, { memo } from 'react';
import { IoColorPaletteOutline } from "react-icons/io5";

const FilterColors=()=>{
  return (
     <div className="flex flex-col w-full px-2 py-3 gap-2">
          <div className="flex items-center justify-start p-1">
            <IoColorPaletteOutline color="black" size={18} />
            &nbsp;&nbsp;<h4 className="text-lg text-black font-semibold font-primary">Colors</h4>
          </div>
          <div className="grid grid-cols-6 gap-2 justify-center items-center">
            <button className="w-6 h-6 cursor-pointer bg-red-600 flex justify-center items-center rounded-full"></button>
            <button className="w-6 h-6 cursor-pointer bg-green-800 items-center rounded-full"></button>
            <button className="w-6 h-6 cursor-pointer bg-gray-300 items-center rounded-full"></button>
            <button className="w-6 h-6 cursor-pointer bg-yellow-200 items-center rounded-full"></button>
            <button className="w-6 h-6 cursor-pointer bg-orange-600 items-center rounded-full"></button>
            <button className="w-6 h-6 cursor-pointer bg-yellow-600 items-center rounded-full"></button>
            <button className="w-6 h-6 cursor-pointer bg-blue-600 items-center rounded-full"></button>
            <button className="w-6 h-6 cursor-pointer bg-violet-600 items-center rounded-full"></button>
            <button className="w-6 h-6 cursor-pointer bg-amber-400 items-center rounded-full"></button>
            <button className="w-6 h-6 cursor-pointer bg-green-400  items-center rounded-full"></button>
          </div>
        </div>
  )
}

export default memo(FilterColors);