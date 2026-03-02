"use client";

import { memo, useState, useEffect } from "react";
import useLoggedInAdmin from "@/context/useLoggedInAdmin";
import useLoggedInUser from "@/context/useLoggedInUser";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import PriceCardLoginAlertBtn from "./PriceCardLoginAlertBtn";
import CheckoutModal from "./CheckoutModal";
import ReactMarkdown from "react-markdown";

export type PriceCardType = {
  subscription_plan_id: string;
  name: string;
  path: string;
  duration: string;
  description: string;
  discount: number;
  amount: number;
  currency?: string; // ISO code, plans may specify INR (default will be INR)
};

const PriceCard = ({
  props,
  highlight,
}: {
  props: PriceCardType;
  highlight?: boolean;
}) => {
  const router = useRouter();
  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  const { categoryName, duration: userDuration } = useUserSubscriptionDetails();

  const [openCheckout, setOpenCheckout] = useState(false);
  const pathname = usePathname();

  // ensure modal closes if user navigates away mid‑interaction
  useEffect(() => {
    if (openCheckout) setOpenCheckout(false);
  }, [pathname]);

  const finalAmount = Number(
    (props.amount * (1 - props.discount / 100)).toFixed(2)
  );

  // currency symbol for display (UI always shows the original currency)
  // currency symbol for display (UI always shows original currency)
  const currencySymbol = props.currency?.toUpperCase() === "INR" ? "₹" : "₹"; // everything now shows rupees

  const planName = props.name?.toLowerCase();
  const planDuration = props.duration?.toLowerCase();
  const userPlan = categoryName?.toLowerCase();
  const userDur = userDuration?.toLowerCase();

  const isActive =
    userPlan === planName &&
    userDur &&
    planDuration &&
    userDur.includes(planDuration.includes("year") ? "year" : "month");

  function handlePriceCheckout() {
    if (!loggedInUser && !loggedInAdmin) {
      router.push("/pages/login", { scroll: true });
      return;
    }
    setOpenCheckout(true);
  }

  const durationLabel =
    props.duration?.toLowerCase().includes("year") ? "yr" : "mo";

  return (
    <>
      <div className="flex justify-center w-full px-4">
        <div
          className={`
          relative
          w-[80%] sm:w-[75%] lg:w-[70%]
          max-w-[900px]
          min-h-[420px]
          rounded-3xl
          border
          bg-[var(--color-bg-card)]
          backdrop-blur-xl
          px-7 py-7
          flex flex-col sm:flex-row
          gap-7
          transition-all duration-500
          group

          ${highlight
              ? "border-blue-500/70 shadow-[0_0_45px_rgba(59,130,246,0.35)] scale-[1.02]"
              : "border-[var(--color-border)] hover:shadow-2xl hover:scale-[1.01]"
            }
          `}
        >

          {/* BEST VALUE BADGE */}
          {highlight && (
            <div className="absolute -top-3 left-7">
              <div className="px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide
              bg-gradient-to-r from-amber-400 to-orange-500
              text-white shadow-xl animate-pulse">
                ★ BEST VALUE
              </div>
            </div>
          )}

          {/* LEFT */}
          <div className="flex flex-row sm:flex-col items-center gap-4 sm:min-w-[140px]">

            <div className={`
              p-4 rounded-2xl border
              bg-gradient-to-br from-[var(--color-primary)]/20 to-transparent
              ${highlight ? "shadow-lg shadow-amber-400/20" : ""}
              group-hover:scale-110 transition-transform duration-300
            `}>
              <Image
                src={`${process.env.NEXT_PUBLIC_SUPABASE_IMAGE_URL}/${props.path}`}
                alt={props.name}
                width={60}
                height={60}
                className="object-contain"
              />
            </div>

            <div className="flex flex-col items-start sm:items-center">
              <h2 className="font-extrabold text-2xl text-[var(--color-text-heading)]">
                {props.name}
              </h2>

              <div className="px-3 py-1 mt-1 rounded-full
              bg-[var(--color-primary)]/10
              text-[var(--color-primary)]
              text-xs font-semibold tracking-wide">
                {props.duration}
              </div>
            </div>
          </div>

          <div className="hidden sm:block w-px self-stretch bg-gradient-to-b from-transparent via-[var(--color-border)] to-transparent"></div>

          {/* RIGHT */}
          <div className="flex-1 flex flex-col gap-4 w-full">

            {/* MARKDOWN DESCRIPTION */}
            <div className="
              text-[var(--color-text-muted)]
              text-sm leading-relaxed
              prose prose-sm max-w-none
              prose-headings:text-[var(--color-text-heading)]
              prose-strong:text-[var(--color-text-heading)]
              prose-p:my-1
              prose-ul:my-2
              dark:prose-invert
            ">
              <ReactMarkdown>{props.description}</ReactMarkdown>
            </div>

            {/* PRICE */}
            <div className="flex items-end gap-2 mt-2">
<span className="text-2xl text-[var(--color-text-muted)]">{currencySymbol}</span>

              <span className={`
                font-black tracking-tight
                text-[44px] leading-none
                ${highlight
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500"
                  : "text-[var(--color-text-heading)]"
                }
              `}>
                {finalAmount.toFixed(2)}
              </span>

              <span className="text-sm text-[var(--color-text-muted)] mb-1">
                /{durationLabel}
              </span>
            </div>

            {/* YEARLY INFO */}
            {props.duration?.toLowerCase().includes("year") && (
              <div className="text-xs font-semibold
              text-green-600
              bg-green-100 dark:bg-green-900/30
              dark:text-green-400
              px-3 py-1 rounded-full w-fit">
                Save more with yearly billing
              </div>
            )}

            {/* BUTTON */}
            <div className="mt-3">
              {(loggedInUser && !loggedInAdmin) ||
                (!loggedInUser && loggedInAdmin) ? (
                isActive ? (
                  <button
                    disabled
                    className="w-full cursor-default bg-emerald-600 text-white rounded-xl py-3.5 font-semibold shadow-md"
                  >
                    ✓ Current Plan
                  </button>
                ) : (
                  <button
                    onClick={handlePriceCheckout}
                    className={`
                      w-full rounded-xl py-3.5 font-bold tracking-wide
                      text-white relative overflow-hidden
                      transition-all duration-300

                      ${highlight
                        ? "bg-gradient-to-r from-amber-400 to-orange-500 shadow-lg hover:shadow-amber-400/40"
                        : "bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] hover:shadow-xl"
                      }
                    `}
                  >
                    <span className="relative z-10">Choose Plan</span>

                    {/* shine effect */}
                    <span className="absolute inset-0 opacity-0 group-hover:opacity-20
                    bg-gradient-to-r from-transparent via-white to-transparent
                    translate-x-[-100%] group-hover:translate-x-[100%]
                    transition-all duration-1000"></span>
                  </button>
                )
              ) : (
                <PriceCardLoginAlertBtn title={props.name} />
              )}
            </div>
          </div>
        </div>
      </div>

      <CheckoutModal
        open={openCheckout}
        onClose={() => setOpenCheckout(false)}
        plan={{
          id: props.subscription_plan_id,
          name: props.name,
          duration: props.duration,
          amount: finalAmount,
          currency: props.currency || "INR",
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