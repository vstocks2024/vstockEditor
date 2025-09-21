/* eslint-disable @next/next/no-img-element */
"use client";
import CardLoading from "@/app/pages/home/_components/CardLoading";
import { createClient } from "@/utils/supabase/client";
import { TableCell } from "flowbite-react";
import React, { memo, Suspense } from "react";
import Image from "next/image";

const CategoryImageURL = ({ imagePath }: { imagePath: string }) => {
  async function handleVectorDownload() {
    const supabase = createClient();
    try {
      const { data, error } = await supabase.storage
        .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME!}`)
        .download(imagePath);
      if (error) throw new Error(error.message);
      const link = document.createElement("a");
      link.href = URL.createObjectURL(data);
      link.download = `${imagePath.split("/")[2]}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  }
  return (
    <TableCell className="w-[160px] flex flex-col py-2 pl-2 pr-1 justify-center items-center font-medium bg-[#FAF9FB] text-gray-900 dark:text-white">
      <Suspense fallback={<CardLoading/>}>
      <Image style={{ width:"auto" , height:"auto"}} width={50} height={50} alt="Category Image" onClick={handleVectorDownload} className="aspect-auto rounded-md cursor-pointer" src={`${process.env.NEXT_PUBLIC_SUPABASE_VECTOR_PATH}/${imagePath}`} />
      </Suspense>
    </TableCell>
  );
};

export default memo(CategoryImageURL);


