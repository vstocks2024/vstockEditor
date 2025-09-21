import Link from "next/link";
import React, { memo } from "react";

const CreateCategoryBtn = () => {
  return (
    <Link
      className=" text-[#2E67DD]  hover:text-[#2E67AA] text-[14px]  hover:underline"
      href={"/admin/dashboard/subscription/category/new"}
    >
      Create New Plan
    </Link>
  );
};

export default memo(CreateCategoryBtn);


