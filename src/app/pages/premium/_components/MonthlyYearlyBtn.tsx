"use client";
import { memo, useEffect } from "react";
import PriceCard from "./PriceCard";
import { useState } from "react";
import { nanoid } from "nanoid";
import supabase from "@/utils/supabase/supabaseBrowserClient";
import { toast, Bounce } from "react-toastify";

const MonthlyYearlyBtn = () => {
  const [data, setData] = useState<unknown[]>([]);
  const [switcher, setSwitcher] = useState<string>("monthly");

  useEffect(() => {
    const handleSwitcher = async () => {
      try {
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
      }
    };
    handleSwitcher();
  }, [switcher]);

  return (
    <>
      <div className=" w-full m-0.5 p-0.5 font-primary">
        <div className=" m-0.5 p-0.5 flex flex-col items-center justify-center ">
          <div className="flex-shrink-0 rounded-[66.32px] bg-[#2E67DD] gap-1 p-1 inline-flex flex-row justify-between items-center">
            <button
              onClick={() => setSwitcher("monthly")}
              className={`${switcher === "monthly"
                  ? "bg-white text-black"
                  : "bg-[#2E67DD] text-white"
                } w-[150px] h-[50px] text-center  cursor-pointer rounded-[66.32px] `}
            >
              {switcher === "monthly" ? (
                <h2 className=" font-normal text-[16px] capitalize font-roboto500">
                  Monthly
                </h2>
              ) : (
                <h2 className=" font-normal text-[16px] capitalize font-roboto500">
                  Monthly Plan
                </h2>
              )}
            </button>
            <button
              onClick={() => setSwitcher("yearly")}
              className={`${switcher === "yearly"
                  ? "bg-white text-black"
                  : "bg-[#2E67DD] text-white"
                } w-[150px] h-[50px] text-center rounded-[66.32px] cursor-pointer `}
            >
              {switcher === "yearly" ? (
                <h2 className="font-normal text-[16px] capitalize font-roboto500">
                  Yearly
                </h2>
              ) : (
                <h2 className=" font-normal text-[16px] capitalize font-roboto500">
                  Yearly Plan
                </h2>
              )}
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-start w-full">
        <div className="grid items-center grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 w-full">
          {switcher === "monthly" ? (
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
            })
          ) : (
            <></>
          )}
          {switcher === "yearly" ? (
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
            })
          ) : (
            <></>
          )}
        </div>
      </div>
    </>
  );
};

export default memo(MonthlyYearlyBtn);
