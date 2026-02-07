"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import useLoggedInUser from "./useLoggedInUser";

type Result = {
    categoryName: string | null;
    loading: boolean;
    refresh: () => Promise<void>;
    canDownload: (assetLicense?: string | null) => boolean;
};

export default function useUserSubscriptionDetails(): Result {
    const { loggedInUser } = useLoggedInUser();
    const [categoryName, setCategoryName] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const supabase = createClient();

    async function fetchDetails() {
        setLoading(true);
        try {
            if (!loggedInUser) {
                setCategoryName(null);
                return;
            }

            // 1) read users table to get subscriber ref (subscriber_id)
            const { data: userRow, error: userError } = await supabase
                .from("users")
                .select("subscriber_id")
                .eq("id", loggedInUser.id)
                .single();

            if (userError) throw userError;

            const subscriberId = userRow?.subscriber_id;
            if (!subscriberId) {
                setCategoryName("free");
                return;
            }

            // 2) get users_subscription_plan row to obtain subscription_plan_id
            const { data: uspRow, error: uspError } = await supabase
                .from("users_subscription_plan")
                .select("subscription_plan_id")
                .eq("subscriber_id", subscriberId)
                .single();

            if (uspError) throw uspError;
            const subscriptionPlanId = uspRow?.subscription_plan_id;
            if (!subscriptionPlanId) {
                setCategoryName("free");
                return;
            }

            // 3) get subscription_plan row to obtain subscription_category_id
            const { data: planRow, error: planError } = await supabase
                .from("subscription_plan")
                .select("subscription_category_id")
                .eq("subscription_plan_id", subscriptionPlanId)
                .single();

            if (planError) throw planError;
            const subscriptionCategoryId = planRow?.subscription_category_id;
            if (!subscriptionCategoryId) {
                setCategoryName("free");
                return;
            }

            // 4) get category name
            const { data: catRow, error: catError } = await supabase
                .from("subscription_category")
                .select("name")
                .eq("subscription_category_id", subscriptionCategoryId)
                .single();

            if (catError) throw catError;
            const name = (catRow?.name ?? "free").toString().toLowerCase();
            setCategoryName(name);
        } catch (err) {
            console.error("Error fetching user subscription details:", err);
            setCategoryName("free");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchDetails();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [loggedInUser]);

    function canDownload(assetLicense?: string | null) {
        const license = (assetLicense ?? "free").toString().toLowerCase();
        const cat = (categoryName ?? "free").toString().toLowerCase();

        if (license === "free") return true;
        if (license === "basic") return cat === "basic" || cat === "premium";
        if (license === "premium") return cat === "premium";
        // default: be conservative
        return false;
    }

    return { categoryName, loading, refresh: fetchDetails, canDownload };
}
