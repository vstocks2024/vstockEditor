import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: { autoRefreshToken: false, persistSession: false },
  }
);

// Helper to get plan tier ranking
const getPlanTier = async (subscriptionCategoryId: string): Promise<number> => {
  try {
    const { data } = await supabaseAdmin
      .from("subscription_category")
      .select("name")
      .eq("subscription_category_id", subscriptionCategoryId)
      .single();
    
    if (!data) return 1;
    const name = (data.name || "").toLowerCase();
    if (name === "premium") return 3;
    if (name === "basic") return 2;
    return 1;
  } catch (err) {
    console.error("Error getting plan tier:", err);
    return 1;
  }
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId, subscriptionId } = body;
    if (!userId || !subscriptionId) return NextResponse.json({ error: "Missing params" }, { status: 400 });

    // find subscriber_id from users
    const { data: userRow, error: userErr } = await supabaseAdmin
      .from("users")
      .select("subscriber_id")
      .eq("id", userId)
      .single();
    if (userErr) throw userErr;

    const subscriberId = userRow?.subscriber_id;

    // Get the new plan's subscription category
    const { data: newPlanRow, error: newPlanErr } = await supabaseAdmin
      .from("subscription_plan")
      .select("subscription_category_id")
      .eq("subscription_plan_id", subscriptionId)
      .single();
    if (newPlanErr) throw newPlanErr;

    const newSubscriptionCategoryId = newPlanRow?.subscription_category_id;
    if (!newSubscriptionCategoryId) {
      return NextResponse.json({ error: "Invalid subscription plan" }, { status: 400 });
    }

    const newTier = await getPlanTier(newSubscriptionCategoryId);

    // If user has an existing plan, check if they're trying to downgrade from premium
    if (subscriberId) {
      const { data: currentPlanRow, error: currentPlanErr } = await supabaseAdmin
        .from("users_subscription_plan")
        .select("subscription_plan_id")
        .eq("subscriber_id", subscriberId)
        .single();

      if (!currentPlanErr && currentPlanRow?.subscription_plan_id) {
        const { data: currentPlanDetails, error: currentDetailsErr } = await supabaseAdmin
          .from("subscription_plan")
          .select("subscription_category_id")
          .eq("subscription_plan_id", currentPlanRow.subscription_plan_id)
          .single();

        if (!currentDetailsErr && currentPlanDetails?.subscription_category_id) {
          const currentTier = await getPlanTier(currentPlanDetails.subscription_category_id);

          // Prevent downgrade from premium (tier 3) to lower tiers
          if (currentTier === 3 && newTier < 3) {
            return NextResponse.json(
              {
                error: "Cannot downgrade from premium plan",
                message: "Your premium plan cannot be downgraded. Please contact support if you wish to cancel.",
              },
              { status: 403 }
            );
          }
        }
      }
    }

    // Original logic: insert or upsert
    if (!subscriberId) {
      const { data: insertRow, error: insertErr } = await supabaseAdmin
        .from("users_subscription_plan")
        .insert({ subscription_plan_id: subscriptionId, subscriber_id: userId })
        .select("subscriber_id")
        .single();
      if (insertErr) throw insertErr;
      await supabaseAdmin.from("users").update({ subscriber_id: insertRow.subscriber_id }).eq("id", userId);
      return NextResponse.json({ success: true, message: "Plan changed" });
    }

    // update existing users_subscription_plan for the subscriber
    const { data, error } = await supabaseAdmin
      .from("users_subscription_plan")
      .upsert({ subscriber_id: subscriberId, subscription_plan_id: subscriptionId }, { onConflict: "subscriber_id" })
      .select("subscriber_id");

    if (error) throw error;

    return NextResponse.json({ success: true, message: "Plan updated" });
  } catch (err: unknown) {
    console.error("change-plan error:", err);
    const message = err instanceof Error ? err.message : typeof err === "string" ? err : JSON.stringify(err);
    return NextResponse.json({ error: message || "Internal" }, { status: 500 });
  }
}
