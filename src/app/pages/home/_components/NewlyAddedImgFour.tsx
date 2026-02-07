import React, { memo } from "react";
import Image from "next/image";
import Link from "next/link";

const NewlyAddedImgFour = ({path}:{path:string}) => {
  return (
    <Link className="cursor-pointer" href={"/"}>
      {/* <Image
        width={264}
        height={187.217}
        className="rounded-[10px] bg-cover bg-no-repeat h-auto w-auto  bg-[#D9D9D9]"
        src={`${process.env.NEXT_PUBLIC_SUPABASE_IMAGE_URL}/${path}`}
        alt=""
      /> */}
            <Image
           width={264}
              height={187}
              className="rounded-[10px] bg-cover bg-no-repeat   bg-[#D9D9D9]"
              src={`${process.env.NEXT_PUBLIC_SUPABASE_IMAGE_URL}/${path}`}
              alt=""
              unoptimized
            />
    </Link>
  );
};

export default memo(NewlyAddedImgFour);
