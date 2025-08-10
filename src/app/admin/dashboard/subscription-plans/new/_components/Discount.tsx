"use client";
import { Label } from 'flowbite-react';
import React, { memo } from 'react'

const Discount=()=> {
  return (
        <div>
          <div className="my-2 block">
            <Label
              className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
              htmlFor="discount"
            >
              Discount
            </Label>
          </div>
          <div className="flex flex-row items-center justify-between">
            <input
            placeholder='Enter discount'
              className="w-[600px] cursor-pointer rounded-md px-2 py-1.5 border-gray-800 border focus:outline-none"
              id="discount"
              name="discount"
              type="text"
              required
              autoComplete="off"
            />
          </div>
        </div>
  )
}

export default memo(Discount);