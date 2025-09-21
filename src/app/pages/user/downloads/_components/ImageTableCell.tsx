/* eslint-disable @next/next/no-img-element */
"use client";
import { nanoid } from "nanoid";
import React, { memo } from "react";
import { TableCell } from "./table";
import supabase from "@/utils/supabase/supabaseBrowserClient";
import Image from "next/image";

const ImageTableCell = ({ vectorPath,name,description }: { vectorPath: string;name:string;description:string; }) => {
  const {
    data: { publicUrl },
  } = supabase.storage
    .from(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_NAME}`)
    .getPublicUrl(`${vectorPath}`);

  return (
    <TableCell key={nanoid().toString()} >
      <div className="flex flex-row items-center justify-around  w-full h-full">
      <Image
      height={81}
      width={150}
        src={publicUrl}
        className="hidden lg:flex cursor-pointer aspect-auto object-cover rounded-md"
        alt="Downloaded Image"
      />
                {/* <Image
      height={242}
      width={450}
        src={publicUrl}
        className="flex lg:hidden cursor-pointer aspect-auto object-cover rounded-md"
        alt="Downloaded Image"
      /> */}
            <Image
      height={215}
      width={400}
        src={publicUrl}
        className="flex lg:hidden cursor-pointer aspect-auto object-cover rounded-md"
        alt="Downloaded Image"
      />
      <div className="w-[320px]  hidden xl:block">
       <span><strong>Name&nbsp;{name}</strong></span> 
       <p className="text-justify"><strong>Description</strong><br/>{description}</p>
      </div>
      </div>
    </TableCell>
  );
};

export default memo(ImageTableCell);
