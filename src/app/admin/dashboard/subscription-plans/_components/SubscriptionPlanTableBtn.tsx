import Link from "next/link";
import React, { memo } from "react";

const SubscriptionPlanTableBtn = () => {
  return (
    <Link
      className=" text-[#2E67DD]  hover:text-[#2E67AA] text-[14px]  hover:underline"
      href={"/admin/dashboard/subscription-plans"}
    >
      Subscription Plan Table 
    </Link>
  );
};

export default memo(SubscriptionPlanTableBtn);
