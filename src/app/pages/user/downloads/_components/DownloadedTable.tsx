/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { IoMdInformationCircleOutline } from "react-icons/io";
import useVectorsDownloadedData from "@/context/useVectorsDownloadedData";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "../_components/table";

import React, { memo } from "react";
import { nanoid } from "nanoid";
import ImageTableCell from "./ImageTableCell";
import DownloadedTableCell from "./DownloadedTableCell";
import AttributeTableCell from "./AttributeTableCell";

const DownloadedTable = () => {
  const { vectors } = useVectorsDownloadedData();
  return (
    <Table className="bg-[#E0E0E0] mt-6 xl:mt-0 table-fixed">
      {/* <TableCaption></TableCaption> */}
      <TableHeader className="">
        <TableRow className="">
          <TableHead className="w-[70%] lg:w-[60%]">Details</TableHead>
          {/* <TableHead className="hidden lg:flex lg:w-[20%] lg:align-middle">Download Date</TableHead> */}
          <TableHead className="w-0 lg:w-auto"><span className="hidden lg:flex">Download Date</span></TableHead>
          <TableHead className="w-[30%] lg:w-[20%]">
            <div className="flex flex-row items-center justify-end-safe w-full space-x-1">
              <IoMdInformationCircleOutline
                color="black"
                className=""
                size={16}
              />
              <span>howToAttribute</span>
            </div>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {vectors &&
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          vectors.map((item: any) => {
            return (
              <TableRow
                key={nanoid().toString()}
                className="bg-[#EDEDED] h-[150px] lg:h-[250px]"
              >
                <ImageTableCell
                  vectorPath={item.jpeg_path}
                  name={item.name}
                  description={item.description}
                />
                <DownloadedTableCell vectorId={item.vector_id} />
                <AttributeTableCell vectorPath={item.jpeg_path} />
              </TableRow>
            );
          })}
      </TableBody>
    </Table>
  );
};

export default memo(DownloadedTable);
