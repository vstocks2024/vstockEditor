"use client";
import { Label } from 'flowbite-react'
import { nanoid } from 'nanoid';
import React, { memo } from 'react'

const Duration=()=>{
  return (
     <div>
          <div className="my-2 block">
            <Label
              className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
              htmlFor="duration"
            >
              Duration
            </Label>
          </div>
 <div className="flex flex-row items-center justify-between">
        <select
          required
          defaultValue={""}
          id="duration"
          name="duration"
          className="w-[600px] cursor-pointer rounded-md px-2 py-1.5 border-gray-800 border focus:outline-none">
          <option value={""} disabled hidden>
            Choose an option
          </option>
          <option key={nanoid().toString()} value={"monthly"}>
            monthly
          </option>
          <option key={nanoid().toString()} value={"yearly"}>
            yearly
          </option>
        </select>
      </div>
        </div>
  )
}

export default memo(Duration);