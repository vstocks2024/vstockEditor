"use client";
import React from "react";
import { memo } from "react";
import ChangeAmount from "./ChangeAmount";
// import ChangeDuration from "./ChangeDuration";
import ChangeDiscount from "./ChangeDiscount";
import ChangeDescription from "./ChangeDescription";
import SubscriptionPlanTableBtn from "../../_components/SubscriptionPlanTableBtn";


// eslint-disable-next-line @typescript-eslint/no-unused-vars
const EditSubscriptionPlanForm = () => {
  return (
    <div className="flex flex-col items-center justify-start">
      <div className="flex flex-row items-center justify-end w-full"><SubscriptionPlanTableBtn/></div>
    <div className="mx-2 my-2 p-4 w-full flex-col  gap-6 border-2  rounded-md border-gray-400">
     <ChangeAmount/>
     {/* <ChangeDuration/> */}
     <ChangeDiscount/>
     <ChangeDescription/>
    </div>
    </div>
  );
};

export default memo(EditSubscriptionPlanForm);



