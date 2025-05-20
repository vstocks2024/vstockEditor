import { IoMdInformationCircleOutline } from "react-icons/io";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../_components/table";


import React, { memo } from 'react'

const DownloadedTable=()=> {
  return (
    <Table className="bg-[#F0F0F0] mt-6 xl:mt-0">
  <TableCaption></TableCaption>
  <TableHeader className="">
    <TableRow className="">
      <TableHead className="w-[50%]">Details</TableHead>
      <TableHead className="w-[20%]">Download Date</TableHead>
      <TableHead className="w-[30%] flex flex-row items-center  justify-end">
        <IoMdInformationCircleOutline color="white"  size={14}/><span>howToAttribute</span>
        </TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow className="bg-[#F7F7F7]">
      <TableCell className="w-[50%]">INV001</TableCell>
      <TableCell className="w-[20%]">Paid</TableCell>
      <TableCell className="w-[30%]">Credit Card</TableCell>
  
    </TableRow>
  </TableBody>
</Table>

  )
}

export default memo(DownloadedTable);


