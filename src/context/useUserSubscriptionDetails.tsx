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

// simple module-level cache shared across hook instances
let subscriptionCache: {
  categoryName: string | null;
  expiryDate: string | null;
  duration: string | null;
} | null = null;

// remember which user the cache belongs to so we can invalidate on logout/login
let lastUserId: string | null = null;

export default function useUserSubscriptionDetails(): Result {
  const { loggedInUser } = useLoggedInUser();

  const [categoryName, setCategoryName] = useState<string | null>(
    subscriptionCache?.categoryName ?? null
  );
  const [expiryDate, setExpiryDate] = useState<string | null>(
    subscriptionCache?.expiryDate ?? null
  );
  const [duration, setDuration] = useState<string | null>(
    subscriptionCache?.duration ?? null
  ); // ✅ NEW
  const [loading, setLoading] = useState<boolean>(!subscriptionCache);

  const supabase = createClient();

  async function fetchDetails(force: boolean = false) {
    // if we already have cached details and we're not forcing a reload
    if (subscriptionCache && !force) {
      setCategoryName(subscriptionCache.categoryName);
      setExpiryDate(subscriptionCache.expiryDate);
      setDuration(subscriptionCache.duration);
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      if (!loggedInUser) {
        setCategoryName("free");
        setExpiryDate(null);
        setDuration(null);
        subscriptionCache = { categoryName: "free", expiryDate: null, duration: null };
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
        subscriptionCache = { categoryName: "free", expiryDate: null, duration: null };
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
        subscriptionCache = { categoryName: "free", expiryDate: null, duration: null };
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
      let expiryDateValue: string | null = null;
      if (createdAt) {
        const start = new Date(createdAt);
        const expiry = new Date(start);

        if (planDuration === "yearly") {
          expiry.setDate(expiry.getDate() + 365);
        } else {
          expiry.setDate(expiry.getDate() + 30);
        }

        expiryDateValue = expiry.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
        setExpiryDate(expiryDateValue);
      } else {
        setExpiryDate(null);
      }

      // cache final values
      subscriptionCache = {
        categoryName: name,
        expiryDate: expiryDateValue,
        duration: planDuration,
      };

    } catch (err) {
      console.error("Error fetching subscription:", err);
      setCategoryName("free");
      setExpiryDate(null);
      setDuration(null);
      subscriptionCache = { categoryName: "free", expiryDate: null, duration: null };
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // when the logged in user changes, invalidate cache if it's a different id
    if (loggedInUser?.id !== lastUserId) {
      subscriptionCache = null;
      lastUserId = loggedInUser?.id ?? null;
      setCategoryName(null);
      setExpiryDate(null);
      setDuration(null);
      setLoading(!subscriptionCache);
    }

    // always call fetchDetails; caching inside prevents unnecessary network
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
    refresh: () => fetchDetails(true),
    canDownload,
  };
}