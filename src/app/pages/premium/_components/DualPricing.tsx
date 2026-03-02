"use client";

import { memo, useEffect, useState } from "react";
import PriceCard from "./PriceCard";
import supabase from "@/utils/supabase/supabaseBrowserClient";
import { toast, Bounce } from "react-toastify";
import { Skeleton } from "@/components/ui/skeleton";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";

const DualPricing = () => {
  const [monthly, setMonthly] = useState<any | null>(null);
  const [yearly, setYearly] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const { loading: subscriptionLoading } = useUserSubscriptionDetails();

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);

        const [mRes, yRes] = await Promise.all([
          supabase
            .from("subscription_plan_category_view")
            .select("*")
            .eq("duration", "monthly"),
          supabase
            .from("subscription_plan_category_view")
            .select("*")
            .eq("duration", "yearly"),
        ]);

        if (mRes.error) throw new Error(mRes.error.message);
        if (yRes.error) throw new Error(yRes.error.message);

        setMonthly((mRes.data && mRes.data[0]) || null);
        setYearly((yRes.data && yRes.data[0]) || null);
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch plans", {
          position: "top-right",
          autoClose: 4000,
          theme: "light",
          transition: Bounce,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const isLoading = subscriptionLoading || loading;

  return (
    <div className="w-full py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      {/* SECTION HEADER */}
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          Choose Your Plan
        </h2>
        <p className="text-gray-600 mt-2 sm:mt-3 text-sm sm:text-base max-w-2xl mx-auto px-4">
          Flexible pricing options. Upgrade anytime. No hidden charges.
        </p>
      </div>

      {isLoading ? (
        /* SKELETON STATE */
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10 items-stretch justify-center max-w-6xl mx-auto px-4">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="w-full lg:w-[420px] px-6 sm:px-8 py-8 sm:py-10 border rounded-3xl shadow-md flex flex-col gap-6"
            >
              <Skeleton className="h-8 w-32 mx-auto" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-12 w-40 mx-auto" />
              <Skeleton className="h-12 w-full rounded-xl mt-4" />
            </div>
          ))}
        </div>
      ) : (
        /* PRICING CARDS */
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12 items-stretch justify-center max-w-6xl mx-auto">
          {/* MONTHLY */}
          <div className="flex flex-col items-center w-full lg:w-1/2 px-4">
            <span className="mb-6 sm:mb-8 text-lg font-bold tracking-widest uppercase text-gray-500">
              Monthly Plan
            </span>

            {monthly && (
              <PriceCard
                key={monthly.subscription_plan_id}
                props={{
                  subscription_plan_id: monthly.subscription_plan_id,
                  name: monthly.name,
                  path: monthly.path,
                  duration: monthly.duration,
                  description: monthly.description,
                  discount: monthly.discount,
                  amount: monthly.amount,
                  currency: monthly.currency || "INR",
                }}
              />
            )}
          </div>

          {/* YEARLY */}
          <div className="flex flex-col items-center w-full lg:w-1/2 px-4">
            <span className="mb-6 sm:mb-8 text-lg font-bold tracking-widest uppercase text-blue-600">
              Yearly Plan
            </span>

            {yearly && (
              <PriceCard
                key={yearly.subscription_plan_id}
                props={{
                  subscription_plan_id: yearly.subscription_plan_id,
                  name: yearly.name,
                  path: yearly.path,
                  duration: yearly.duration,
                  description: yearly.description,
                  discount: yearly.discount,
                  amount: yearly.amount,
                  currency: yearly.currency || "INR",
                }}
                highlight={true}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(DualPricing);