import Link from "next/link";
import React, { memo } from "react";

const CreatePlanBtn = () => {
  return (
    <Link
      className=" text-[#2E67DD]  hover:text-[#2E67AA] text-[14px]  hover:underline"
      href={"/admin/dashboard/subscription/plans/new"}
    >
      Create New Plan
    </Link>
  );
};

export default memo(CreatePlanBtn);
