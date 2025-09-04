"use client";
import { Button, TableCell } from "flowbite-react";
import React, { memo } from "react";
import { handleVideoDelete } from "@/actions/admin/dashboard/videos";

const VideoDeleteButton = ({ videoId }: { videoId: string }) => {
  const handleVideoDeleteWithId = handleVideoDelete.bind(null, videoId);
  return (
    <TableCell className="bg-[#FAF9FB]">
      <form action={handleVideoDeleteWithId}>
        <Button
          type="submit"
          className="border-none px-3 py-1.5 text-center text-white cursor-pointer"
         color={"red"}
        >
          Delete
        </Button>
      </form>
    </TableCell>
  );
};

export default memo(VideoDeleteButton);
