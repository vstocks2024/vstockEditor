"use client";
import { Label } from 'flowbite-react';
import React, { memo } from 'react'

const Description=()=> {
  return (
        <div>
          <div className="my-2 block">
            <Label
              className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
              htmlFor="description"
            >
              Description
            </Label>
          </div>
          <div className="flex flex-row items-center justify-between">
            <textarea
              rows={8}
              
            placeholder='Enter description'
              className="w-[600px] cursor-pointer resize-none  rounded-md px-2 py-1.5 border-gray-800 border focus:outline-none"
              id="description"
              name="description"
              autoComplete="off"
              required
            />
          </div>
        </div>
  )
}

export default memo(Description);