"use client";
// import supabase from "@/utils/supabase/supabaseBrowserClient";
import { Label, Radio } from "flowbite-react";
import React, { memo } from "react";

const VideoLicenseField = () => {
  
  
const handleLicenseChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
console.log(e.target.value);

  };

  return (
    <div>
      <div className="my-2 block">
        <Label
          className=" after:ml-0.5 after:text-red-500 after:content-['*'] text-gray-400"
          htmlFor="selectlicense"
        >
          Select License
        </Label>
      </div>

      <div className="flex flex-row  items-center justify-start space-x-4">
        <div className="flex flex-row justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="videolicense"
            value="free"
            onChange={handleLicenseChange}
          />
          <Label htmlFor="free">Free</Label>
        </div>
        <div className="flex flex-row justify-center items-center gap-2">
          <Radio
            className="cursor-pointer"
            name="videolicense"
            value="premium"
            onChange={handleLicenseChange}
          />
          <Label htmlFor="premium">Premium</Label>
        </div>
      </div>
    </div>
  );
};

export default memo(VideoLicenseField);
