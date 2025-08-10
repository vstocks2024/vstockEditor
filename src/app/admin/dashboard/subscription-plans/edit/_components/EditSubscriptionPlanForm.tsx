"use client";
import React from "react";
import { memo } from "react";
import ChangeCategory from "./ChangeCategory";
import ChangePrice from "./ChangePrice";
// import ChangeDuration from "./ChangeDuration";
// import ChangeDiscount from "./ChangeDiscount";
// import ChangeDescription from "./ChangeDescription";


// eslint-disable-next-line @typescript-eslint/no-unused-vars
const EditSubscriptionPlanForm = () => {
  return (
    <div className="mx-2 my-2 p-4 w-full flex-col  gap-6 border-2  rounded-md border-gray-400">
     <ChangeCategory/>
     <ChangePrice/>
     {/* <ChangeDuration/>
     <ChangeDiscount/>
     <ChangeDescription/> */}
    </div>
  );
};

export default memo(EditSubscriptionPlanForm);



