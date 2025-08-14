"use client";
import { Button, TableCell } from "flowbite-react";
import React, { memo } from "react";
import { handleVideoDelete } from "@/actions/admin/dashboard/videos";

const VideoDeleteButton = ({ videoPath }: { videoPath: string }) => {
  const handleVideoDeleteWithId = handleVideoDelete.bind(null, videoPath);
  return (
    <TableCell>
      <form action={handleVideoDeleteWithId}>
        <Button
          type="submit"
          className="border-none px-3 py-1 text-white cursor-pointer"
         color={"red"}
        >
          Delete
        </Button>
      </form>
    </TableCell>
  );
};

export default memo(VideoDeleteButton);
