"use client";
import { memo } from "react";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";
import MonthlyYearlyBtn from "./MonthlyYearlyBtn";

const ProductIntroduction = () => {
  return (
    <main className="container mx-auto py-12 md:py-16 px-6 md:px-8 font-[family-name:var(--font-open-sans)]">
      <div className="flex flex-col items-center justify-between gap-8 max-w-4xl mx-auto">
        <div className="w-full text-right">
          <SubscriptionStatus />
        </div>
        <div className="w-full text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--color-text-heading)] leading-tight">
            Our Product Plans
          </h1>
        </div>
        <p className="text-[var(--color-text-muted)] text-center text-base sm:text-lg max-w-lg font-normal leading-relaxed">
          All plans include video editing features, unlimited storage, unlimited project files, and auto captions.
        </p>
        <MonthlyYearlyBtn />
      </div>
    </main>
  );
};

function SubscriptionStatus() {
  const { categoryName, loading } = useUserSubscriptionDetails();
  return (
    <p className="text-sm text-[var(--color-text-muted)] font-medium">
      {loading ? "Checking subscription..." : `Current plan: ${categoryName ? categoryName.toUpperCase() : "FREE"}`}
    </p>
  );
}

export default memo(ProductIntroduction);
