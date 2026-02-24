"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import useLoggedInUser from "./useLoggedInUser";

type Result = {
  categoryName: string | null;
  expiryDate: string | null;
  duration: string | null;   // ✅ NEW
  loading: boolean;
  refresh: () => Promise<void>;
  canDownload: (assetLicense?: string | null) => boolean;
};

export default function useUserSubscriptionDetails(): Result {
  const { loggedInUser } = useLoggedInUser();

  const [categoryName, setCategoryName] = useState<string | null>(null);
  const [expiryDate, setExpiryDate] = useState<string | null>(null);
  const [duration, setDuration] = useState<string | null>(null); // ✅ NEW
  const [loading, setLoading] = useState<boolean>(false);

  const supabase = createClient();

  async function fetchDetails() {
    setLoading(true);

    try {
      if (!loggedInUser) {
        setCategoryName("free");
        setExpiryDate(null);
        setDuration(null);
        return;
      }

      // 1️⃣ get subscriber_id
      const { data: userRow, error: userError } = await supabase
        .from("users")
        .select("subscriber_id")
        .eq("id", loggedInUser.id)
        .single();

      if (userError) throw userError;

      const subscriberId = userRow?.subscriber_id;

      if (!subscriberId) {
        setCategoryName("free");
        setExpiryDate(null);
        setDuration(null);
        return;
      }

      // 2️⃣ get subscription + created_at
      const { data: uspRow, error: uspError } = await supabase
        .from("users_subscription_plan")
        .select("subscription_plan_id, created_at")
        .eq("subscriber_id", subscriberId)
        .single();

      if (uspError) throw uspError;

      const subscriptionPlanId = uspRow?.subscription_plan_id;
      const createdAt = uspRow?.created_at;

      if (!subscriptionPlanId) {
        setCategoryName("free");
        setExpiryDate(null);
        setDuration(null);
        return;
      }

      // 3️⃣ get plan info (category + duration)
      const { data: planRow, error: planError } = await supabase
        .from("subscription_plan")
        .select("subscription_category_id, duration")
        .eq("subscription_plan_id", subscriptionPlanId)
        .single();

      if (planError) throw planError;

      const subscriptionCategoryId = planRow?.subscription_category_id;
      const planDuration = (planRow?.duration ?? "monthly").toLowerCase();

      setDuration(planDuration); // ✅ STORE DURATION

      // 4️⃣ category name
      const { data: catRow, error: catError } = await supabase
        .from("subscription_category")
        .select("name")
        .eq("subscription_category_id", subscriptionCategoryId)
        .single();

      if (catError) throw catError;

      const name = (catRow?.name ?? "free").toLowerCase();
      setCategoryName(name);

      // 5️⃣ calculate expiry
      if (createdAt) {
        const start = new Date(createdAt);
        const expiry = new Date(start);

        if (planDuration === "yearly") {
          expiry.setDate(expiry.getDate() + 365);
        } else {
          expiry.setDate(expiry.getDate() + 30);
        }

        setExpiryDate(
          expiry.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        );
      } else {
        setExpiryDate(null);
      }

    } catch (err) {
      console.error("Error fetching subscription:", err);
      setCategoryName("free");
      setExpiryDate(null);
      setDuration(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loggedInUser]);

  function canDownload(assetLicense?: string | null) {
    const license = (assetLicense ?? "free").toLowerCase();
    const cat = (categoryName ?? "free").toLowerCase();

    if (license === "free") return true;
    if (license === "basic") return cat === "basic" || cat === "premium";
    if (license === "premium") return cat === "premium";
    return false;
  }

  return {
    categoryName,
    expiryDate,
    duration,   // ✅ RETURNED
    loading,
    refresh: fetchDetails,
    canDownload,
  };
}