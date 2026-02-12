"use client";
import { memo, useEffect } from "react";
import PriceCard from "./PriceCard";
import { useState } from "react";
import { nanoid } from "nanoid";
import supabase from "@/utils/supabase/supabaseBrowserClient";
import { toast, Bounce } from "react-toastify";
import { Skeleton } from "@/components/ui/skeleton";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";

const MonthlyYearlyBtn = () => {
  const [data, setData] = useState<unknown[]>([]);
  const [switcher, setSwitcher] = useState<string>("monthly");
  const [plansLoading, setPlansLoading] = useState<boolean>(false);
  const { loading: subscriptionLoading } = useUserSubscriptionDetails();

  useEffect(() => {
    const handleSwitcher = async () => {
      try {
        setPlansLoading(true);
        if (switcher === "monthly") {
          const { data, error } = await supabase
            .from("subscription_plan_category_view")
            .select("*")
            .eq("duration", "monthly");
          if (error) throw new Error(error.message);
          console.log(data);
          setData(data);
        } else if (switcher === "yearly") {
          const { data, error } = await supabase
            .from("subscription_plan_category_view")
            .select("*")
            .eq("duration", "yearly");
          if (error) throw new Error(error.message);
          console.log(data);
          setData(data);
        }
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch plans", {
          position: "top-right",
          autoClose: 4000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      } finally {
        setPlansLoading(false);
      }
    };
    handleSwitcher();
  }, [switcher]);

  return (
    <>
      <div className="w-full font-[family-name:var(--font-open-sans)]">
        <div className="flex flex-col items-center justify-center">
          <div className="inline-flex flex-row justify-between items-center gap-1 p-1 rounded-full bg-[var(--color-primary)]">
            <button
              type="button"
              onClick={() => setSwitcher("monthly")}
              className={`min-w-[140px] h-12 px-6 text-center cursor-pointer rounded-full font-medium text-sm transition focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 ${
                switcher === "monthly"
                  ? "bg-white text-[var(--color-text-primary)] shadow"
                  : "bg-transparent text-white hover:bg-white/10"
              }`}
            >
              {switcher === "monthly" ? "Monthly" : "Monthly Plan"}
            </button>
            <button
              type="button"
              onClick={() => setSwitcher("yearly")}
              className={`min-w-[140px] h-12 px-6 text-center rounded-full cursor-pointer font-medium text-sm transition focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 ${
                switcher === "yearly"
                  ? "bg-white text-[var(--color-text-primary)] shadow"
                  : "bg-transparent text-white hover:bg-white/10"
              }`}
            >
              {switcher === "yearly" ? "Yearly" : "Yearly Plan"}
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-start w-full mt-10">
        <div className="grid items-stretch grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 w-full max-w-6xl mx-auto">
          {subscriptionLoading || plansLoading ? (
            Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={`plan-skeleton-${idx}`}
                className="flex flex-col items-center justify-center"
              >
                <div className="px-6 py-8 sm:px-8 sm:py-10 border border-[var(--color-border)] shadow-[var(--shadow-card)] rounded-2xl bg-[var(--color-bg-card)] w-[280px] sm:max-w-[320px] min-h-[260px] flex flex-col gap-4">
                  <div className="inline-flex items-center gap-3">
                    <Skeleton className="h-8 w-14 rounded-md" />
                    <Skeleton className="h-6 w-24" />
                  </div>
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-10/12" />
                  <Skeleton className="h-10 w-24" />
                  <Skeleton className="h-11 w-full rounded-full" />
                </div>
              </div>
            ))
          ) : (
            <>
              {switcher === "monthly" &&
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                data?.map((card: any) => {
                  return (
                    <PriceCard
                      key={nanoid().toString()}
                      props={{
                        subscription_plan_id: card.subscription_plan_id,
                        name: card.name,
                        path: card.path,
                        duration: card.duration,
                        description: card.description,
                        discount: card.discount,
                        amount: card.amount,
                      }}
                    />
                  );
                })}
              {switcher === "yearly" &&
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                data?.map((card: any) => {
                  return (
                    <PriceCard
                      key={nanoid().toString()}
                      props={{
                        subscription_plan_id: card.subscription_plan_id,
                        name: card.name,
                        path: card.path,
                        duration: card.duration,
                        description: card.description,
                        discount: card.discount,
                        amount: card.amount,
                      }}
                    />
                  );
                })}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default memo(MonthlyYearlyBtn);
