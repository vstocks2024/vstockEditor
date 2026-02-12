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
      <div className="flex flex-col items-center justify-center font-[family-name:var(--font-open-sans)]">
        <div className="relative px-6 py-8 sm:px-8 sm:py-10 border border-[var(--color-border)] shadow-[var(--shadow-card)] rounded-2xl bg-[var(--color-bg-card)] w-[280px] sm:max-w-[320px] min-h-[480px] hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-card-hover)] transition-all flex flex-col items-center justify-between gap-6">

          {props.name === "Basic" && (
            <div className="absolute top-0 right-0 inline-flex justify-end">
              <span className="bg-[var(--color-primary)] text-white px-3 py-1 text-xs font-semibold rounded-bl-xl rounded-tr-2xl">
                Recommended
              </span>
            </div>
          )}

          <div className="flex flex-col gap-4 flex-1">
            <div className="inline-flex items-center gap-2">
              <Image
                src={`${process.env.NEXT_PUBLIC_SUPABASE_IMAGE_URL}/${props.path}`}
                alt={props.name}
                width={56}
                height={22}
              />
              <h2 className="font-semibold text-xl sm:text-2xl text-[var(--color-text-heading)]">
                {props.name}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[var(--color-text-muted)] text-justify leading-relaxed">
              {props.description}
            </p>

            <div className="inline-flex items-baseline gap-0.5">
              <sup className="text-lg font-medium text-[var(--color-text-muted)]">RS</sup>
              <span className="text-4xl sm:text-5xl font-bold text-[var(--color-text-heading)] ml-0.5">
                {finalAmount}
              </span>
            </div>
          </div>

          <div className="w-full flex justify-center">
            {(loggedInUser && !loggedInAdmin) || (!loggedInUser && loggedInAdmin) ? (
              isActive ? (
                <button className="w-full max-w-[200px] cursor-default bg-emerald-600 text-white rounded-full px-6 py-3.5 font-semibold text-base" disabled>
                  Current Plan
                </button>
              ) : (
                <button
                  onClick={handlePriceCheckout}
                  className="w-full max-w-[200px] cursor-pointer bg-white border-2 border-[var(--color-border)] rounded-full px-6 py-3.5 font-semibold text-base text-[var(--color-text-primary)] hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] hover:text-white transition"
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
