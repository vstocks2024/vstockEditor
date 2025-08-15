"use client";
import { memo } from "react";
import VideoNameField from "./VideoNameField";
import VideoDescriptionField from "./VideoDescriptionField";
import VideoTableLinkBtn from "./VideoTableLinkBtn";
import SelectCategory from "./SelectCategory";
import SelectTag from "./SelectTag";
import VideoLicenseField from "./VideoLicenseField";
import VideoOrientationField from "./VideoOrientationField";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const EditVideoForm = () => {
  return (<div>
    <VideoTableLinkBtn/>
    <form className="m-2 p-4  w-full flex flex-col  gap-4 border-2  rounded-md border-gray-400">
      <VideoNameField />
      <VideoDescriptionField />
      <SelectCategory/>
      <SelectTag/>
      <VideoLicenseField/>
      <VideoOrientationField/>
    </form>
    </div>
  );
};

export default memo(EditVideoForm);
