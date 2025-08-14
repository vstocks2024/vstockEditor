"use client";
import { Button } from "flowbite-react";
import React, { memo, useActionState } from "react";
import VideoFileUpload from "./VideoFileUpload";
import { handleNewVideoSubmitForm } from "@/actions/admin/dashboard/videos";
import VideoCategory from "./VideoCategory";
import VideoTags from "./VideoTags";
import VideoName from "./VideoName";
import VideoDescription from "./VideoDescription";
import VideoLicense from "./VideoLicense";
import VideoOrientation from "./VideoOrientation";

const initialState = {
  videoname: undefined,
  videodescription: undefined,
  videocategory: undefined,
  videotags:undefined,
  videolicense: undefined,
  videoorientation: undefined,
  videofile: undefined,
};

const NewVideoForm = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [data, action, pending] = useActionState(
    handleNewVideoSubmitForm,
    initialState
  );

  return (
    <form
      action={action}
      className="mx-2 my-2 p-4 w-full flex flex-col  gap-4 border-2 font-primary  rounded-md border-gray-400"
    >
      <VideoName />
      <VideoDescription />
      <VideoCategory />
      <VideoTags />
      <VideoLicense/>
      <VideoOrientation/>
      <VideoFileUpload />

      <div className="flex flex-row my-2 items-center space-x-4">
        <Button
          className={`${
            pending ? "cursor-wait" : "cursor-pointer"
          } w-[200px] focus:outline-none`}
          disabled={pending}
          type="submit"
        >
          {pending ? "Submitting" : "Submit"}
        </Button>
        <Button outline className="w-[200px]" type="reset">
          Reset
        </Button>
      </div>
    </form>
  );
};

export default memo(NewVideoForm);
