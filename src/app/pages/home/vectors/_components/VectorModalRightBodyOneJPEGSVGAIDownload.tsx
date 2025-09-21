"use client"

import * as React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { TfiDownload } from "react-icons/tfi";
import VectorModalRightBodyOneAIDownloadBtn from "./VectorModalRightBodyOneAIDownloadBtn";
import VectorModalRightBodyOneJPEGDownloadBtn from "./VectorModalRightBodyOneJPEGDownloadBtn";
import VectorModalRightBodyOneSVGDownloadBtn from "./VectorModalRightBodyOneSVGDownloadBtn";

const VectorModalRightBodyOneJPEGSVGAIDownload=()=>{
  const [position, setPosition] = React.useState("bottom");
  

  return (
    <DropdownMenu>
      <DropdownMenuTrigger  asChild>
        <TfiDownload className="cursor-pointer"/>
      </DropdownMenuTrigger>
      <DropdownMenuContent  className="w-28  bg-white border-gray-300 p-2">
        <DropdownMenuLabel>File Type</DropdownMenuLabel>
        <hr className="border-gray-300 -ml-2 -mr-2 w-auto"/>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
      <VectorModalRightBodyOneJPEGDownloadBtn/>
      <VectorModalRightBodyOneSVGDownloadBtn/>
      <VectorModalRightBodyOneAIDownloadBtn/>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}


export default  React.memo(VectorModalRightBodyOneJPEGSVGAIDownload);

