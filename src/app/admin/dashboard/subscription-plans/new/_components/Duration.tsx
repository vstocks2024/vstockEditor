"use client";
import { Label } from 'flowbite-react'
import { nanoid } from 'nanoid';
import React, { memo } from 'react'

function Duration() {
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
          className="w-[600px] cursor-pointer rounded-md px-2 py-1.5 border-gray-800 border focus:outline-none"
        >
          <option value={""} disabled hidden>
            Choose an option
          </option>
          <option key={nanoid().toString()} value={"1"}>
            1
          </option>
          <option key={nanoid().toString()} value={"2"}>
            2
          </option>
          <option key={nanoid().toString()} value={"3"}>
            3
          </option>
            <option key={nanoid().toString()} value={"4"}>
            4
          </option>
                    <option key={nanoid().toString()} value={"5"}>
            5
          </option>
                    <option key={nanoid().toString()} value={"6"}>
            6
          </option>
                    <option key={nanoid().toString()} value={"7"}>
            7
          </option>
                    <option key={nanoid().toString()} value={"8"}>
            8
          </option>
                    <option key={nanoid().toString()} value={"9"}>
            9
          </option>
                    <option key={nanoid().toString()} value={"10"}>
            10
          </option>
                    <option key={nanoid().toString()} value={"11"}>
            11
          </option>
                    <option key={nanoid().toString()} value={"12"}>
            12
          </option>
        </select>
      </div>
        </div>
  )
}

export default memo(Duration);