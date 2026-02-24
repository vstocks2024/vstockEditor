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
          <div className="inline-flex gap-1 p-1 rounded-full bg-[var(--color-primary)]">

            <button
              onClick={() => setSwitcher("monthly")}
              className={`min-w-[140px] h-12 px-6 rounded-full font-medium text-sm transition ${
                switcher === "monthly"
                  ? "bg-white text-[var(--color-text-primary)] shadow"
                  : "bg-transparent text-white hover:bg-white/10"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setSwitcher("yearly")}
              className={`min-w-[140px] h-12 px-6 rounded-full font-medium text-sm transition ${
                switcher === "yearly"
                  ? "bg-white text-[var(--color-text-primary)] shadow"
                  : "bg-transparent text-white hover:bg-white/10"
              }`}
            >
              Yearly
            </button>

          </div>
        </div>
      </div>

      {/* SINGLE CARD CENTER */}
      <div className="flex justify-center items-start w-full mt-12">

        {(subscriptionLoading || plansLoading) ? (

          <div className="px-7 py-9 border rounded-3xl w-[320px] flex flex-col gap-5 shadow">
            <Skeleton className="h-8 w-28" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-12 w-40" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>

        ) : plan ? (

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
              currency: plan.currency || "USD",
            }}
            highlight={switcher === "yearly"} // yearly shows premium badge
          />

        ) : null}

      </div>
    </>
  );
};

export default memo(MonthlyYearlyBtn);