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
  currency?: string;
};

type PriceCardProps = {
  props: PriceCardType;
  highlight?: boolean;
};

const PriceCard = ({ props, highlight }: PriceCardProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const { loggedInUser } = useLoggedInUser();
  const { loggedInAdmin } = useLoggedInAdmin();
  const { categoryName, duration: userDuration } =
    useUserSubscriptionDetails();

  const [openCheckout, setOpenCheckout] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (openCheckout) setOpenCheckout(false);
  }, [pathname]);

  const isYearly =
    highlight || props.duration?.toLowerCase().includes("year");

  const finalAmount = Number(
    (props.amount * (1 - props.discount / 100)).toFixed(2)
  );

  const originalAmount = props.discount > 0 ? props.amount : null;

  const durationLabel = isYearly ? "year" : "month";

  const planName = props.name?.toLowerCase();
  const planDuration = props.duration?.toLowerCase();
  const userPlan = categoryName?.toLowerCase();
  const userDur = userDuration?.toLowerCase();

  const isActive =
    userPlan === planName &&
    userDur &&
    planDuration &&
    userDur.includes(isYearly ? "year" : "month");

  const userHasSubscription = userPlan && userPlan !== "free";
  const userIsYearly = userDur && userDur.includes("year");

  const isDowngrade =
    userHasSubscription &&
    userIsYearly &&
    !isYearly &&
    userPlan === planName;

  function handlePriceCheckout() {
    if (!loggedInUser && !loggedInAdmin) {
      router.push("/pages/login");
      return;
    }
    setOpenCheckout(true);
  }

  return (
    <>
      <div className="flex justify-center w-full">
        <div
          className={`relative w-full max-w-sm sm:max-w-md lg:max-w-[420px] transition-all duration-300 ${
            isHovered ? "-translate-y-1" : ""
          }`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className={`relative rounded-2xl overflow-hidden border transition-all duration-300 ${
              isYearly
                ? isActive
                  ? "bg-[#0f0f0f] border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]"
                  : "bg-[#0f0f0f] border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.7)]"
                : isActive
                ? "bg-green-50 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]"
                : "bg-white border-gray-200 shadow-sm"
            }`}
          >
            {isYearly && (
              <div className="absolute top-4 right-4">
                <div className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-semibold tracking-wide">
                  MOST VALUE
                </div>
              </div>
            )}

            {isActive && (
              <div className="absolute top-4 left-4">
                <div className="px-3 py-1 rounded-full bg-green-500 text-white text-xs font-semibold tracking-wide">
                  ✓ ACTIVE
                </div>
              </div>
            )}

            <div className="p-6 sm:p-8">
              {/* ICON */}
              <div className="mb-6 flex justify-start">
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl p-4 flex items-center justify-center border ${
                    isYearly
                      ? "bg-white/5 border-white/10"
                      : "bg-gray-100 border-gray-200"
                  }`}
                >
                  <Image
                    src={`${process.env.NEXT_PUBLIC_SUPABASE_IMAGE_URL}/${props.path}`}
                    alt={props.name}
                    width={40}
                    height={40}
                    className={`object-contain ${
                      isYearly ? "opacity-90 invert" : ""
                    }`}
                    priority
                  />
                </div>
              </div>

              {/* TITLE */}
              <div className="mb-6">
                <h3
                  className={`text-xl sm:text-2xl font-semibold tracking-tight mb-3 ${
                    isYearly ? "text-white" : "text-gray-900"
                  }`}
                >
                  {props.name}
                </h3>

                <div className="flex items-center flex-wrap gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs border ${
                      isYearly
                        ? "bg-white/5 text-white/70 border-white/10"
                        : "bg-gray-100 text-gray-600 border-gray-200"
                    }`}
                  >
                    {props.duration}
                  </span>

                  {props.discount > 0 && (
                    <span
                      className={`px-3 py-1 rounded-full text-xs border ${
                        isYearly
                          ? "bg-white/5 text-white/70 border-white/10"
                          : "bg-gray-100 text-gray-600 border-gray-200"
                      }`}
                    >
                      Save {props.discount}%
                    </span>
                  )}
                </div>
              </div>

              {/* PRICE */}
              <div className="mb-8">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span
                    className={`text-4xl sm:text-5xl font-semibold tracking-tight ${
                      isYearly ? "text-white" : "text-gray-900"
                    }`}
                  >
                    ₹{finalAmount.toFixed(0)}
                  </span>

                  <span
                    className={`text-base sm:text-lg ${
                      isYearly ? "text-white/50" : "text-gray-500"
                    }`}
                  >
                    /{durationLabel}
                  </span>
                </div>

                {originalAmount && (
                  <div
                    className={`mt-3 line-through text-sm ${
                      isYearly ? "text-white/40" : "text-gray-400"
                    }`}
                  >
                    ₹{originalAmount}
                  </div>
                )}
              </div>

              {/* DESCRIPTION */}
              <div className="mb-8">
                <div
                  className={`text-sm leading-relaxed max-h-56 overflow-y-auto pr-1 ${
                    isYearly ? "text-white/70" : "text-gray-600"
                  }`}
                >
                  <ReactMarkdown
                    components={{
                      ul: ({ ...props }) => (
                        <ul className="space-y-2.5" {...props} />
                      ),
                      li: ({ ...props }) => (
                        <li
                          className={`flex items-start gap-2 text-sm ${
                            isYearly ? "text-white/70" : "text-gray-600"
                          }`}
                          {...props}
                        >
                          <span
                            className={
                              isYearly ? "text-white/40" : "text-gray-400"
                            }
                          >
                            •
                          </span>
                          <span>{props.children}</span>
                        </li>
                      ),
                    }}
                  >
                    {props.description}
                  </ReactMarkdown>
                </div>
              </div>

              {/* BUTTON */}
              <div>
                {(loggedInUser && !loggedInAdmin) ||
                (!loggedInUser && loggedInAdmin) ? (
                  isActive ? (
                    <button
                      disabled
                      className={`w-full rounded-xl py-3 sm:py-4 px-6 font-semibold text-base sm:text-lg cursor-not-allowed border-2 ${
                        isYearly
                          ? "bg-green-500/20 text-green-600 border-green-500"
                          : "bg-green-50 text-green-700 border-green-500"
                      }`}
                    >
                      ✓ Current Plan
                    </button>
                  ) : isDowngrade ? (
                    <button
                      disabled
                      className="w-full rounded-xl py-3 sm:py-4 px-6 font-semibold text-base sm:text-lg cursor-not-allowed bg-gray-200 text-gray-500 border border-gray-300"
                    >
                      Cannot Downgrade
                    </button>
                  ) : (
                    <button
                      onClick={handlePriceCheckout}
                      className={`w-full rounded-xl py-3 sm:py-4 px-6 font-semibold text-base sm:text-lg transition-all duration-200 active:scale-95 ${
                        isYearly
                          ? "bg-blue-600 text-white hover:bg-blue-500"
                          : "bg-gray-900 text-white hover:bg-gray-800"
                      }`}
                    >
                      {userHasSubscription ? "Switch Plan" : "Get Started"}
                    </button>
                  )
                ) : (
                  <PriceCardLoginAlertBtn title={props.name} />
                )}
              </div>

              <div
                className={`mt-6 text-center text-xs ${
                  isYearly ? "text-white/40" : "text-gray-400"
                }`}
              >
                Secure payment • Cancel anytime
              </div>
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