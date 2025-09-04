"use client";
import { TableCell } from "flowbite-react";
import Link from "next/link";
import React, { memo } from "react";

const VideoEditButton = ({videoId}:{videoId:string}) => {
  return (
    <TableCell className="bg-[#FAF9FB]">
      <Link
        href={`/admin/dashboard/uploads/videos/edit/${videoId}`}
        className="text-blue-600 hover:underline text-center hover:text-blue-800 dark:text-blue-500 dark:hover:text-blue-700"
      >
        Edit
      </Link>
    </TableCell>
  );
};

export default memo(VideoEditButton);
