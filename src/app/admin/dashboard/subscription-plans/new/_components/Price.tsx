"use client";
import { Label } from 'flowbite-react';
import React, { memo } from 'react'

const Price=()=> {
  return (
        <div>
          <div className="my-2 block">
            <Label
              className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
              htmlFor="price"
            >
              Price
            </Label>
          </div>
          <div className="flex flex-row items-center justify-between">
            <input
              placeholder="Enter price"
              className="w-[600px] cursor-pointer rounded-md px-2 py-1.5 border  focus:outline-none border-gray-800" 
              id="price"
              name="price"
              type="text"
              required
              autoComplete='off'
            />
          </div>
        </div>
  )
}

export default memo(Price);