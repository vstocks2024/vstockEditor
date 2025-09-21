import Link from "next/link";
import React, { memo } from "react";

const SubscriptionCategoryTableBtn = () => {
  return (
    <Link
      className=" text-[#2E67DD]  hover:text-[#2E67AA] text-[14px]  hover:underline"
      href={"/admin/dashboard/subscription/category"}
    >
      Subscription Category Table 
    </Link>
  );
};

export default memo(SubscriptionCategoryTableBtn);
