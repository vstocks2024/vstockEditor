"use client";

import { memo, useState } from "react";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";
import Image from "next/image";
import { useRouter } from "next/navigation";
import PriceCardLoginAlertBtn from "./PriceCardLoginAlertBtn";
import CheckoutModal from "./CheckoutModal";

export type PriceCardType = {
  subscription_plan_id: string;
  name: string;
  path: string;
  duration: string;
  description: string;
  discount: number;
  amount: number;
};

const PriceCard = ({ props }: { props: PriceCardType }) => {
  const router = useRouter();
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();

  const [openCheckout, setOpenCheckout] = useState(false);
  const { categoryName } = useUserSubscriptionDetails();

  const finalAmount = Math.ceil(
    props.amount * (1 - props.discount / 100)
  );

  const isActive = categoryName?.toLowerCase() === props.name.toLowerCase();

  function handlePriceCheckout() {
    if (!loggedInUser && !loggedInAdmin) {
      router.push("/pages/login", { scroll: true });
      return;
    }

    // ✅ OPEN POPUP INSTEAD OF ROUTE CHANGE
    setOpenCheckout(true);
  }

  return (
    <>
      <div className="flex flex-col items-center justify-center font-primary">
        <div className="relative px-6 py-9 sm:px-8 sm:py-12 border shadow-sm rounded-[21.21px] bg-[#FDFDFE] w-[280px] sm:max-w-[330px] h-[500px] hover:border-[#5E5CEE] flex flex-col items-center justify-between">

          {props.name === "Basic" && (
            <div className="absolute top-2.5 right-2.5 w-full inline-flex justify-end">
              <span className="bg-[#2E67DD] text-white px-4 text-[12px] py-0.5 rounded-tl-[20px] rounded-tr-[15px] rounded-br-[15px]">
                Recommended
              </span>
            </div>
          )}

          <div className="flex flex-col">
            <div className="inline-flex items-center gap-2">
              <Image
                src={`${process.env.NEXT_PUBLIC_SUPABASE_IMAGE_URL}/${props.path}`}
                alt={props.name}
                width={65}
                height={25}
              />
              <h1 className="font-roboto500 font-semibold text-[26px]">
                {props.name}
              </h1>
            </div>
          </div>

          <p className="text-[16px] font-roboto500 text-justify">
            {props.description}
          </p>

          <div className="inline-flex items-center">
            <sup className="text-[22px] font-roboto500">RS</sup>
            <h1 className="text-[66px] font-roboto500 ml-1">
              {finalAmount}
            </h1>
          </div>

          <div>
            {(loggedInUser && !loggedInAdmin) || (!loggedInUser && loggedInAdmin) ? (
              isActive ? (
                <button className="cursor-default bg-green-600 text-white rounded-[48px] px-[30px] py-[18px] font-roboto500 text-[19px]" disabled>
                  Current Plan
                </button>
              ) : (
                <button
                  onClick={handlePriceCheckout}
                  className="cursor-pointer bg-white border border-[#E7E9F1] rounded-[48px] px-[30px] py-[18px] font-roboto500 text-[19px] hover:bg-[#3580F0] hover:text-white transition"
                >
                  {props.name}
                </button>
              )
            ) : (
              <PriceCardLoginAlertBtn title={props.name} />
            )}
          </div>
        </div>
      </div>

      {/* ✅ CHECKOUT POPUP */}
      <CheckoutModal
        open={openCheckout}
        onClose={() => setOpenCheckout(false)}
        plan={{
          id: props.subscription_plan_id,
          name: props.name,
          duration: props.duration,
          amount: finalAmount,
        }}
        auth={{
          userId: loggedInUser?.id || loggedInAdmin?.id,
          email: loggedInUser?.email || loggedInAdmin?.email,
          role: loggedInUser ? "user" : "admin",
        }}
      />

    </>
  );
};

export default memo(PriceCard);
