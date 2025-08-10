"use client";
import { memo } from "react";
import { nanoid } from "nanoid";
import { Label } from "flowbite-react";

const SelectCategory = () => {
  return (
    <div>
      <div className="my-2 block">
        <Label
          className="after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
          htmlFor="category"
        >
         Select Category
        </Label>
      </div>
      <div className="flex flex-row items-center justify-between">
        <select
          required
          defaultValue={""}
          id="category"
          name="category"
          className="w-[600px] cursor-pointer rounded-md px-2 py-1.5  border-gray-800 border focus:outline-none"
        >
          <option value={""} disabled hidden>
            Choose an option
          </option>
          <option key={nanoid().toString()} value={"free"}>
            Free
          </option>
          <option key={nanoid().toString()} value={"basic"}>
            Basic
          </option>
          <option key={nanoid().toString()} value={"pro"}>
            Pro
          </option>
        </select>
      </div>
    </div>
  );
};

export default memo(SelectCategory);
