"use client";
import { memo } from "react";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";
import DualPricing from "./DualPricing";

const ProductIntroduction = () => {
  return (
    <main className="w-full py-10 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 font-[family-name:var(--font-open-sans)]">
      <div className="flex flex-col items-center justify-between gap-6 sm:gap-8 max-w-5xl mx-auto">
        <div className="w-full flex justify-end">
          <SubscriptionStatus />
        </div>
        <div className="w-full text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-text-heading)] leading-tight px-2">
            Our Product Plans
          </h1>
        </div>
        <p className="text-[var(--color-text-muted)] text-center text-base sm:text-lg max-w-3xl font-normal leading-relaxed px-4">
          All plans include video editing features, unlimited storage, unlimited project files, and auto captions.
        </p>
        <DualPricing />
      </div>
    </main>
  );
};

function SubscriptionStatus() {
  const { categoryName, loading } = useUserSubscriptionDetails();
  return (
    <p className="text-xs sm:text-sm text-[var(--color-text-muted)] font-medium px-4">
      {loading ? "Checking subscription..." : `Current plan: ${categoryName ? categoryName.toUpperCase() : "FREE"}`}
    </p>
  );
}

export default memo(ProductIntroduction);
