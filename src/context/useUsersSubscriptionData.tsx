"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

interface SubscriptionPlan {
  subscriber_id: string;
  subscription_plan_id: string;
  created_at: string;
  updated_at: string;
  // add other fields if your table has them
}

interface UserSubscriptionContextType {
  subscriptions: SubscriptionPlan[] | null;
  loading: boolean;
  refreshSubscriptions: () => Promise<void>;
}

const UserSubscriptionContext = createContext<UserSubscriptionContextType | undefined>(undefined);

interface UserSubscriptionProviderProps {
  userId: string;
  children: ReactNode;
}

const supabaseAdmin: SupabaseClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

/**
 * Provider to wrap your app and provide user subscription data
 */
export const UserSubscriptionProvider = ({ userId, children }: UserSubscriptionProviderProps) => {
  const [subscriptions, setSubscriptions] = useState<SubscriptionPlan[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchSubscriptions = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabaseAdmin
        .from<SubscriptionPlan>("users_subscription_plan")
        .select("*")
        .eq("subscriber_id", userId);

      if (error) {
        console.error("Error fetching subscriptions:", error);
        setSubscriptions([]);
      } else {
        setSubscriptions(data);
      }
    } catch (err) {
      console.error("Unexpected error fetching subscriptions:", err);
      setSubscriptions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchSubscriptions();
    }
  }, [userId]);

  return (
    <UserSubscriptionContext.Provider
      value={{
        subscriptions,
        loading,
        refreshSubscriptions: fetchSubscriptions,
      }}
    >
      {children}
    </UserSubscriptionContext.Provider>
  );
};

/**
 * Custom hook to use user subscription context
 */
export const useUserSubscription = (): UserSubscriptionContextType => {
  const context = useContext(UserSubscriptionContext);
  if (!context) {
    throw new Error("useUserSubscription must be used within a UserSubscriptionProvider");
  }
  return context;
};
