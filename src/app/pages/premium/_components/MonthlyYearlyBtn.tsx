"use client";

import { memo, useEffect, useState } from "react";
import PriceCard from "./PriceCard";
import supabase from "@/utils/supabase/supabaseBrowserClient";
import { toast, Bounce } from "react-toastify";
import { Skeleton } from "@/components/ui/skeleton";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";

const MonthlyYearlyBtn = () => {
  const [data, setData] = useState<any[]>([]);
  const [switcher, setSwitcher] = useState<string>("yearly"); // yearly default
  const [plansLoading, setPlansLoading] = useState<boolean>(false);
  const { loading: subscriptionLoading } = useUserSubscriptionDetails();

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setPlansLoading(true);

        const { data, error } = await supabase
          .from("subscription_plan_category_view")
          .select("*")
          .eq("duration", switcher);

        if (error) throw new Error(error.message);

        setData(data || []);
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch plans", {
          position: "top-right",
          autoClose: 4000,
          theme: "light",
          transition: Bounce,
        });
      } finally {
        setPlansLoading(false);
      }
    };

    fetchPlans();
  }, [switcher]);

  const plan = data?.[0]; // 👈 only one plan needed

  return (
    <>
      {/* TOGGLE */}
      <div className="w-full font-[family-name:var(--font-open-sans)]">
        <div className="flex justify-center">
          <div className="inline-flex gap-2 p-1 rounded-full bg-[var(--color-primary)] shadow-sm">
            <button
              onClick={() => setSwitcher("monthly")}
              aria-pressed={switcher === "monthly"}
              className={`min-w-[120px] h-12 px-5 rounded-full font-medium text-sm transition-flex transition-colors duration-200 ${
                switcher === "monthly"
                  ? "bg-white text-[var(--color-text-primary)] shadow"
                  : "bg-transparent text-white/90 hover:bg-white/10"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setSwitcher("yearly")}
              aria-pressed={switcher === "yearly"}
              className={`min-w-[120px] h-12 px-5 rounded-full font-medium text-sm transition-flex transition-colors duration-200 ${
                switcher === "yearly"
                  ? "bg-white text-[var(--color-text-primary)] shadow"
                  : "bg-transparent text-white/90 hover:bg-white/10"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>
      </div>

      {/* SINGLE CARD CENTER */}
      <div className="flex justify-center items-start w-full mt-10">
        <div className="w-full max-w-[980px] px-4">
          {(subscriptionLoading || plansLoading) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="px-6 py-8 border rounded-2xl shadow">
                <Skeleton className="h-8 w-36" />
                <Skeleton className="h-4 w-full mt-3" />
                <Skeleton className="h-12 w-40 mt-4" />
                <Skeleton className="h-12 w-full rounded-xl mt-4" />
              </div>
              <div className="px-6 py-8 border rounded-2xl shadow">
                <Skeleton className="h-8 w-36" />
                <Skeleton className="h-4 w-full mt-3" />
                <Skeleton className="h-12 w-40 mt-4" />
                <Skeleton className="h-12 w-full rounded-xl mt-4" />
              </div>
            </div>
          ) : plan ? (
            <div className="grid grid-cols-1">
              <div className="mx-auto">
                <PriceCard
                  key={plan.subscription_plan_id}
                  props={{
                    subscription_plan_id: plan.subscription_plan_id,
                    name: plan.name,
                    path: plan.path,
                    duration: plan.duration,
                    description: plan.description,
                    discount: plan.discount,
                    amount: plan.amount,
                    currency: plan.currency || "INR",
                  }}
                  highlight={switcher === "yearly"}
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default memo(MonthlyYearlyBtn);