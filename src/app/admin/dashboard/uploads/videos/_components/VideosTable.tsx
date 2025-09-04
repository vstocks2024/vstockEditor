/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";

import { memo } from "react";
import VideoEditButton from "./VideoEditButton";
import VideoDeleteButton from "./VideoDeleteButton";
import VideoTableCell from "./VideoTableCell";
import useAdminVideos from "@/context/useAdminVideos";
import VideosPagination from "./VideosPagination";

const VideoTable = () => {
  const { videos } = useAdminVideos();
  return (
    <div className="overflow-x-auto">
      <Table className="border rounded-md border-gray-400" hoverable>
        <TableHead className="border-b border-b-black">
          <TableRow>
            <TableHeadCell className="w-[250px] text-center">
              DOWNLOAD VIDEO
            </TableHeadCell>
            <TableHeadCell className="w-[100px] text-center">
              VIDEO ID
            </TableHeadCell>
            <TableHeadCell className="w-[100px] text-center">
              NAME
            </TableHeadCell>
            <TableHeadCell className="w-[400px] text-center">
              Description
            </TableHeadCell>
            <TableHeadCell className="w-[100px]">
              <span className="sr-only">Edit</span>
            </TableHeadCell>
            <TableHeadCell className="w-[100px]">
              <span className="sr-only">Delete</span>
            </TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
          {videos ? (
            videos.map((item: any) => {
              return (
                <TableRow
                  key={item.video_id}
                  className="bg-[#FAf9FB] dark:border-gray-700 dark:bg-gray-800"
                >
                  <VideoTableCell
                    videoPath={`${item.path}` }
                  />
                  <TableCell className="text-center bg-[#FAF9FB]">{item.video_id}</TableCell>
                  <TableCell className="text-center bg-[#FAF9FB]">{item.name}</TableCell>
                  <TableCell className="text-justify bg-[#FAF9FB]">{item.description}</TableCell>
                  <VideoEditButton videoId={item.video_id} />
                  <VideoDeleteButton videoId={item.video_id} />
                </TableRow>
              );
            })
          ) : (
            <></>
          )}
        </TableBody>
      </Table>
      <VideosPagination />
    </div>
  );
};
export default memo(VideoTable);
