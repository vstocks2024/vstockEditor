"use client";
import Link from "next/link";
import React, { memo } from "react";
import useUserSubscriptionDetails from "@/context/useUserSubscriptionDetails";
import { Crown, Calendar, ChevronRight, Sparkles } from "lucide-react";

const ChangePlanBtn = () => {
  const { categoryName, expiryDate, loading } = useUserSubscriptionDetails();

  const planLabel = loading ? "Loading..." : (categoryName ?? "free");
  const isPaidPlan = !loading && planLabel !== "free" && planLabel !== "loading...";
  const isPremium = planLabel.toLowerCase() === "premium";

  return (
    <div className="w-full mb-5">
      {/* Main Card */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden">
        
        {/* Header with plan info */}
        <div className="p-4 pb-2">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {isPremium ? (
                <Crown className="text-yellow-400" size={18} />
              ) : (
                <Sparkles className="text-blue-400" size={18} />
              )}
              <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                Current Plan
              </span>
            </div>
            {isPaidPlan && (
              <span className="text-[10px] bg-green-900/50 text-green-400 px-2 py-0.5 rounded-full border border-green-800">
                Active
              </span>
            )}
          </div>

          {/* Plan name with badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white capitalize">
                {planLabel}
              </h3>
              {isPaidPlan && (
                <span className="bg-blue-600/20 text-blue-400 text-[10px] px-2 py-0.5 rounded-full border border-blue-800">
                  Paid
                </span>
              )}
            </div>
            {loading && (
              <div className="animate-pulse h-4 w-16 bg-gray-700 rounded"></div>
            )}
          </div>
        </div>

        {/* Expiry date section - only for paid plans */}
        {isPaidPlan && expiryDate && (
          <div className="mx-4 mb-3 p-2 bg-gray-800/80 rounded-lg border border-gray-700">
            <div className="flex items-center gap-2 text-gray-300">
              <Calendar size={14} className="text-gray-500" />
              <span className="text-xs">Valid until:</span>
              <span className="text-xs font-semibold text-gray-200 ml-auto">
                {expiryDate}
              </span>
            </div>
          </div>
        )}

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mx-4"></div>

        {/* Action button */}
        <div className="p-4 pt-3">
          <Link
            href="/pages/premium"
            className="group relative flex items-center justify-between w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-all duration-300 shadow-lg shadow-blue-900/30"
          >
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"></span>
            <span className="flex items-center gap-2 px-4 py-2.5">
              <Sparkles size={16} className="text-blue-200" />
              <span className="text-sm font-semibold">
                {isPaidPlan ? "Change Plan" : "Upgrade Now"}
              </span>
            </span>
            <span className="pr-4">
              <ChevronRight size={18} className="text-blue-200 group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        </div>

        {/* Feature hint for free users */}
        {!isPaidPlan && !loading && (
          <div className="px-4 pb-4 -mt-1">
            <p className="text-[10px] text-gray-500 flex items-center gap-1">
              <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
              Unlock premium features with an upgrade
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(ChangePlanBtn);