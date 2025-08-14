"use client";
// import supabase from "@/utils/supabase/supabaseBrowserClient";
import { Label, Radio } from "flowbite-react";

import React, { memo } from "react";

const VectorOrientationField = () => {


  const handleOrientationChange = async (e: React.ChangeEvent<HTMLInputElement>) =>{console.log(e.target.value);};

  return (
    <div>
      <div className="my-2 block">
        <Label
          className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
          htmlFor="selectorientation"
        >
          Change Orientation
        </Label>
      </div>

      <div className="flex flex-row  items-center justify-start space-x-4">
        <div className="flex flex-row justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="videoorientation"
            value="horizontal"
            onChange={handleOrientationChange}
          />
          <Label htmlFor="horizontal">Horizontal</Label>
        </div>
        <div className="flex  flex-row  justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="videoorientation"
            value="vertical"
            onChange={handleOrientationChange}
          />
          <Label htmlFor="vertical">Vertical</Label>
        </div>
        <div className="flex flex-row justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="videoorientation"
            value="square"
            onChange={handleOrientationChange}
          />
          <Label htmlFor="square">Square</Label>
        </div>
      </div>
    </div>
  );
};

export default memo(VectorOrientationField);
