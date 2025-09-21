import Link from "next/link";
import React, { memo } from "react";
import Image from "next/image";

const NewlyAddedImgOne = ({path}:{path:string}) => {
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
              className="rounded-[10px] bg-cover bg-no-repeat  object-fill  bg-[#D9D9D9]"
              src={`${process.env.NEXT_PUBLIC_SUPABASE_IMAGE_URL}/${path}`}
              alt=""
            />
    </Link>
  );
};

export default memo(NewlyAddedImgOne);
