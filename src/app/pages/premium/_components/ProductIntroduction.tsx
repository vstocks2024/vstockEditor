"use client";
import { memo } from "react";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";
import MonthlyYearlyBtn from "./MonthlyYearlyBtn";

const ProductIntroduction = () => {
  return (
    <main className="container mx-auto py-16 px-8 font-primary">
      <div className="m-0.5 p-0.5 flex flex-col items-center justify-between space-y-6">
        <div className="w-full text-right">
          {/* show current subscription status if available */}
          {/* eslint-disable-next-line @typescript-eslint/no-unused-vars */}
          {/** client hook used inside component */}
          <SubscriptionStatus />
        </div>
        <div className=" w-full pt-2  m-0.5 p-0.5">
          <h2 className="text-3xl sm:text-4xl md:text-5xl not-italic  leading-[48px] text-center">
            Our Product Plans
          </h2>
        </div>
        <div className="w-full flex flex-col justify-center items-center pb-10  m-0.5">
          <p className="text-[#5D5D5D] text-justify text-wrap  w-full  m-0.5 p-0.5 text-[16px] sm:max-w-[400px]  font-normal">
            All plans include video editing features, unlimited storage,
            unlimited project files, and auto captions.
          </p>
        </div>
        <MonthlyYearlyBtn />
      </div>
    </main>
  );
};

function SubscriptionStatus() {
  const { categoryName, loading } = useUserSubscriptionDetails();
  return (
    <div className="text-sm text-gray-600">
      {loading ? "Checking subscription..." : `Current: ${categoryName ? categoryName.toUpperCase() : "FREE"}`}
    </div>
  );
}

export default memo(ProductIntroduction);
