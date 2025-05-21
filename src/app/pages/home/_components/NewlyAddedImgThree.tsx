import React, { memo } from "react";
import Image from "next/image";
import Link from "next/link";

const NewlyAddedImgThree = () => {
  return (
    <Link className="cursor-pointer" href={"/"}>
      <Image
        width={264}
        height={187.217}
        className="rounded-[10px] bg-cover bg-no-repeat h-auto w-auto  bg-[#D9D9D9]"
        src="/images/Newly3.svg"
        alt=""
      />
    </Link>
  );
};

export default memo(NewlyAddedImgThree);
